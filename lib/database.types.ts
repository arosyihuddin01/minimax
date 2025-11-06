export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          display_name: string | null
          avatar_url: string | null
          timezone: string
          language: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          display_name?: string | null
          avatar_url?: string | null
          timezone?: string
          language?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string | null
          avatar_url?: string | null
          timezone?: string
          language?: string
          created_at?: string
          updated_at?: string
        }
      }
      llm_providers: {
        Row: {
          id: string
          user_id: string
          name: string
          provider_type: string
          base_url: string
          api_key_encrypted: string
          available_models: Json
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          provider_type: string
          base_url: string
          api_key_encrypted: string
          available_models?: Json
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          provider_type?: string
          base_url?: string
          api_key_encrypted?: string
          available_models?: Json
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      trading_agents: {
        Row: {
          id: string
          user_id: string
          name: string
          crypto_pair: string
          llm_provider_id: string
          strategy_params: Json
          risk_percentage: number
          stop_loss_percentage: number | null
          take_profit_percentage: number | null
          max_position_size: number | null
          trading_frequency: string
          status: string
          total_trades: number
          win_rate: number
          total_pnl: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          crypto_pair: string
          llm_provider_id: string
          strategy_params?: Json
          risk_percentage?: number
          stop_loss_percentage?: number | null
          take_profit_percentage?: number | null
          max_position_size?: number | null
          trading_frequency?: string
          status?: string
          total_trades?: number
          win_rate?: number
          total_pnl?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          crypto_pair?: string
          llm_provider_id?: string
          strategy_params?: Json
          risk_percentage?: number
          stop_loss_percentage?: number | null
          take_profit_percentage?: number | null
          max_position_size?: number | null
          trading_frequency?: string
          status?: string
          total_trades?: number
          win_rate?: number
          total_pnl?: number
          created_at?: string
          updated_at?: string
        }
      }
      trading_positions: {
        Row: {
          id: string
          user_id: string
          agent_id: string
          crypto_pair: string
          side: string
          entry_price: number
          current_price: number
          quantity: number
          unrealized_pnl: number
          unrealized_pnl_percentage: number
          stop_loss_price: number | null
          take_profit_price: number | null
          opened_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          agent_id: string
          crypto_pair: string
          side: string
          entry_price: number
          current_price: number
          quantity: number
          unrealized_pnl?: number
          unrealized_pnl_percentage?: number
          stop_loss_price?: number | null
          take_profit_price?: number | null
          opened_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          agent_id?: string
          crypto_pair?: string
          side?: string
          entry_price?: number
          current_price?: number
          quantity?: number
          unrealized_pnl?: number
          unrealized_pnl_percentage?: number
          stop_loss_price?: number | null
          take_profit_price?: number | null
          opened_at?: string
          updated_at?: string
        }
      }
      trading_history: {
        Row: {
          id: string
          user_id: string
          agent_id: string
          crypto_pair: string
          side: string
          entry_price: number
          exit_price: number
          quantity: number
          realized_pnl: number
          realized_pnl_percentage: number
          fees: number
          status: string
          opened_at: string
          closed_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          agent_id: string
          crypto_pair: string
          side: string
          entry_price: number
          exit_price: number
          quantity: number
          realized_pnl: number
          realized_pnl_percentage: number
          fees?: number
          status?: string
          opened_at: string
          closed_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          agent_id?: string
          crypto_pair?: string
          side?: string
          entry_price?: number
          exit_price?: number
          quantity?: number
          realized_pnl?: number
          realized_pnl_percentage?: number
          fees?: number
          status?: string
          opened_at?: string
          closed_at?: string
          created_at?: string
        }
      }
      agent_logs: {
        Row: {
          id: string
          user_id: string
          agent_id: string
          level: string
          message: string
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          agent_id: string
          level: string
          message: string
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          agent_id?: string
          level?: string
          message?: string
          metadata?: Json
          created_at?: string
        }
      }
      market_alerts: {
        Row: {
          id: string
          user_id: string
          crypto_pair: string
          alert_type: string
          target_price: number
          current_price: number | null
          is_triggered: boolean
          is_active: boolean
          created_at: string
          triggered_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          crypto_pair: string
          alert_type: string
          target_price: number
          current_price?: number | null
          is_triggered?: boolean
          is_active?: boolean
          created_at?: string
          triggered_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          crypto_pair?: string
          alert_type?: string
          target_price?: number
          current_price?: number | null
          is_triggered?: boolean
          is_active?: boolean
          created_at?: string
          triggered_at?: string | null
        }
      }
      user_settings: {
        Row: {
          id: string
          user_id: string
          setting_key: string
          setting_value: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          setting_key: string
          setting_value: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          setting_key?: string
          setting_value?: Json
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
