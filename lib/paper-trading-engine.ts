// Paper Trading Engine - Simulates trade execution

import { supabase } from './supabase-client'
import { marketDataService } from './market-data-service'

export interface TradeOrder {
  agentId: string
  cryptoPair: string
  side: 'buy' | 'sell'
  quantity: number
  orderType: 'market' | 'limit'
  limitPrice?: number
}

export interface Position {
  id: string
  agentId: string
  cryptoPair: string
  side: 'buy' | 'sell'
  entryPrice: number
  currentPrice: number
  quantity: number
  unrealizedPnl: number
  unrealizedPnlPercentage: number
  stopLossPrice?: number
  takeProfitPrice?: number
}

class PaperTradingEngine {
  private positions: Map<string, Position> = new Map()

  // Execute a trade (paper trading simulation)
  async executeTrade(userId: string, order: TradeOrder): Promise<{ success: boolean; message: string; positionId?: string }> {
    try {
      const currentPrice = marketDataService.getCurrentPrice(order.cryptoPair)

      if (currentPrice <= 0) {
        return { success: false, message: 'Invalid market price' }
      }

      const executionPrice = order.orderType === 'market' 
        ? currentPrice 
        : order.limitPrice || currentPrice

      // For buy orders, create a new position
      if (order.side === 'buy') {
        const { data: position, error } = await supabase
          .from('trading_positions')
          .insert({
            user_id: userId,
            agent_id: order.agentId,
            crypto_pair: order.cryptoPair,
            side: order.side,
            entry_price: executionPrice,
            current_price: executionPrice,
            quantity: order.quantity,
            unrealized_pnl: 0,
            unrealized_pnl_percentage: 0,
          })
          .select()
          .single()

        if (error) throw error

        // Log the trade
        await this.logTrade(userId, order.agentId, {
          action: 'BUY',
          cryptoPair: order.cryptoPair,
          price: executionPrice,
          quantity: order.quantity,
        })

        return { 
          success: true, 
          message: `Buy order executed at $${executionPrice.toFixed(2)}`,
          positionId: position.id 
        }
      } else {
        // For sell orders, close existing position
        const { data: existingPositions } = await supabase
          .from('trading_positions')
          .select('*')
          .eq('user_id', userId)
          .eq('agent_id', order.agentId)
          .eq('crypto_pair', order.cryptoPair)
          .eq('side', 'buy')
          .limit(1)
          .maybeSingle()

        if (!existingPositions) {
          return { success: false, message: 'No open position to close' }
        }

        const position = existingPositions
        const realizedPnl = (executionPrice - position.entry_price) * position.quantity
        const realizedPnlPercentage = ((executionPrice - position.entry_price) / position.entry_price) * 100

        // Move to history
        await supabase.from('trading_history').insert({
          user_id: userId,
          agent_id: order.agentId,
          crypto_pair: order.cryptoPair,
          side: 'buy',
          entry_price: position.entry_price,
          exit_price: executionPrice,
          quantity: position.quantity,
          realized_pnl: realizedPnl,
          realized_pnl_percentage: realizedPnlPercentage,
          fees: 0,
          status: 'completed',
          opened_at: position.opened_at,
        })

        // Delete from positions
        await supabase
          .from('trading_positions')
          .delete()
          .eq('id', position.id)

        // Update agent stats
        await this.updateAgentStats(order.agentId, realizedPnl, realizedPnl > 0)

        // Log the trade
        await this.logTrade(userId, order.agentId, {
          action: 'SELL',
          cryptoPair: order.cryptoPair,
          price: executionPrice,
          quantity: order.quantity,
          pnl: realizedPnl,
        })

        return { 
          success: true, 
          message: `Sell order executed at $${executionPrice.toFixed(2)}. P&L: ${realizedPnl >= 0 ? '+' : ''}$${realizedPnl.toFixed(2)}` 
        }
      }
    } catch (error) {
      console.error('Trade execution error:', error)
      return { success: false, message: 'Trade execution failed' }
    }
  }

  // Update position prices and check stop loss / take profit
  async updatePositions(userId: string) {
    try {
      const { data: positions } = await supabase
        .from('trading_positions')
        .select('*')
        .eq('user_id', userId)

      if (!positions || positions.length === 0) return

      for (const position of positions) {
        const currentPrice = marketDataService.getCurrentPrice(position.crypto_pair)
        
        if (currentPrice <= 0) continue

        const unrealizedPnl = (currentPrice - position.entry_price) * position.quantity
        const unrealizedPnlPercentage = ((currentPrice - position.entry_price) / position.entry_price) * 100

        // Update position
        await supabase
          .from('trading_positions')
          .update({
            current_price: currentPrice,
            unrealized_pnl: unrealizedPnl,
            unrealized_pnl_percentage: unrealizedPnlPercentage,
          })
          .eq('id', position.id)

        // Check stop loss
        if (position.stop_loss_price && currentPrice <= position.stop_loss_price) {
          await this.executeTrade(userId, {
            agentId: position.agent_id,
            cryptoPair: position.crypto_pair,
            side: 'sell',
            quantity: position.quantity,
            orderType: 'market',
          })
        }

        // Check take profit
        if (position.take_profit_price && currentPrice >= position.take_profit_price) {
          await this.executeTrade(userId, {
            agentId: position.agent_id,
            cryptoPair: position.crypto_pair,
            side: 'sell',
            quantity: position.quantity,
            orderType: 'market',
          })
        }
      }
    } catch (error) {
      console.error('Error updating positions:', error)
    }
  }

  // Update agent statistics
  private async updateAgentStats(agentId: string, pnl: number, isWin: boolean) {
    const { data: agent } = await supabase
      .from('trading_agents')
      .select('*')
      .eq('id', agentId)
      .single()

    if (!agent) return

    const newTotalTrades = agent.total_trades + 1
    const newWinRate = isWin 
      ? ((agent.win_rate * agent.total_trades + 100) / newTotalTrades)
      : ((agent.win_rate * agent.total_trades) / newTotalTrades)
    const newTotalPnl = agent.total_pnl + pnl

    await supabase
      .from('trading_agents')
      .update({
        total_trades: newTotalTrades,
        win_rate: newWinRate,
        total_pnl: newTotalPnl,
      })
      .eq('id', agentId)
  }

  // Log trade activity
  private async logTrade(userId: string, agentId: string, details: any) {
    await supabase.from('agent_logs').insert({
      user_id: userId,
      agent_id: agentId,
      level: 'info',
      message: `${details.action} ${details.quantity} ${details.cryptoPair} at $${details.price.toFixed(2)}${details.pnl !== undefined ? ` - P&L: $${details.pnl.toFixed(2)}` : ''}`,
      metadata: details,
    })
  }

  // Start monitoring positions (call this periodically)
  startMonitoring(userId: string) {
    const interval = setInterval(() => {
      this.updatePositions(userId)
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }
}

export const paperTradingEngine = new PaperTradingEngine()
