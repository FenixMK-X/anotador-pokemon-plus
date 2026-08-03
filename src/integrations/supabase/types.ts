export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      dual_battle_challenges: {
        Row: {
          accepted: boolean
          battle_id: string
          created_at: string
          dual_session_id: string
          host_id: string
          host_result: string | null
          id: string
          initiator_id: string | null
          partner_id: string
          partner_result: string | null
          rewarded: boolean
          status: string
          updated_at: string
          winner_id: string | null
        }
        Insert: {
          accepted?: boolean
          battle_id: string
          created_at?: string
          dual_session_id: string
          host_id: string
          host_result?: string | null
          id?: string
          initiator_id?: string | null
          partner_id: string
          partner_result?: string | null
          rewarded?: boolean
          status?: string
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          accepted?: boolean
          battle_id?: string
          created_at?: string
          dual_session_id?: string
          host_id?: string
          host_result?: string | null
          id?: string
          initiator_id?: string | null
          partner_id?: string
          partner_result?: string | null
          rewarded?: boolean
          status?: string
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: []
      }
      dual_challenges: {
        Row: {
          created_at: string
          dual_session_id: string
          host_id: string
          host_results: Json
          id: string
          partner_id: string
          partner_results: Json
          status: string
          updated_at: string
          winner_id: string | null
        }
        Insert: {
          created_at?: string
          dual_session_id: string
          host_id: string
          host_results?: Json
          id?: string
          partner_id: string
          partner_results?: Json
          status?: string
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          dual_session_id?: string
          host_id?: string
          host_results?: Json
          id?: string
          partner_id?: string
          partner_results?: Json
          status?: string
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: []
      }
      dual_sessions: {
        Row: {
          created_at: string
          difficulty: string
          host_completed_battles: Json
          host_id: string
          host_lives: number
          id: string
          partner_completed_battles: Json
          partner_id: string
          partner_lives: number
          region_id: string
          status: string
          updated_at: string
          variant: string
        }
        Insert: {
          created_at?: string
          difficulty: string
          host_completed_battles?: Json
          host_id: string
          host_lives?: number
          id?: string
          partner_completed_battles?: Json
          partner_id: string
          partner_lives?: number
          region_id: string
          status?: string
          updated_at?: string
          variant: string
        }
        Update: {
          created_at?: string
          difficulty?: string
          host_completed_battles?: Json
          host_id?: string
          host_lives?: number
          id?: string
          partner_completed_battles?: Json
          partner_id?: string
          partner_lives?: number
          region_id?: string
          status?: string
          updated_at?: string
          variant?: string
        }
        Relationships: []
      }
      friendships: {
        Row: {
          addressee_id: string
          created_at: string
          id: string
          requester_id: string
          status: string
          updated_at: string
        }
        Insert: {
          addressee_id: string
          created_at?: string
          id?: string
          requester_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          addressee_id?: string
          created_at?: string
          id?: string
          requester_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      game_snapshots: {
        Row: {
          battles: Json
          buffs: Json
          created_at: string
          device_label: string | null
          global_state: Json
          id: string
          is_active: boolean
          regions: Json
          slot_name: string
          slot_order: number
          starter_queue: Json
          tickets: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          battles?: Json
          buffs?: Json
          created_at?: string
          device_label?: string | null
          global_state?: Json
          id?: string
          is_active?: boolean
          regions?: Json
          slot_name?: string
          slot_order?: number
          starter_queue?: Json
          tickets?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          battles?: Json
          buffs?: Json
          created_at?: string
          device_label?: string | null
          global_state?: Json
          id?: string
          is_active?: boolean
          regions?: Json
          slot_name?: string
          slot_order?: number
          starter_queue?: Json
          tickets?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          friend_code: string
          id: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          friend_code: string
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          friend_code?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_trophies: {
        Row: {
          id: string
          times_unlocked: number
          trophy_id: string
          unlocked_at: string
          user_id: string
        }
        Insert: {
          id?: string
          times_unlocked?: number
          trophy_id: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          id?: string
          times_unlocked?: number
          trophy_id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_friend_code: { Args: never; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
