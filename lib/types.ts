import { Database } from './database.types'

// Type-safe Supabase types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type LLMProvider = Database['public']['Tables']['llm_providers']['Row']
export type TradingAgent = Database['public']['Tables']['trading_agents']['Row']
export type TradingPosition = Database['public']['Tables']['trading_positions']['Row']
export type TradingHistory = Database['public']['Tables']['trading_history']['Row']
export type AgentLog = Database['public']['Tables']['agent_logs']['Row']
export type MarketAlert = Database['public']['Tables']['market_alerts']['Row']
export type UserSettings = Database['public']['Tables']['user_settings']['Row']

// Enums
export type AgentStatus = 'active' | 'paused' | 'stopped'
export type TradeSide = 'buy' | 'sell'
export type AlertType = 'price_above' | 'price_below' | 'percent_change'
export type LogLevel = 'info' | 'warn' | 'error' | 'success'
