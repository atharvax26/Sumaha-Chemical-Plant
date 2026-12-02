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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      plant_activity: {
        Row: {
          action: string
          activity_date: string
          description: string
          id: string
          module: string
          owner_id: string
          reference: string
        }
        Insert: {
          action: string
          activity_date?: string
          description: string
          id?: string
          module: string
          owner_id: string
          reference?: string
        }
        Update: {
          action?: string
          activity_date?: string
          description?: string
          id?: string
          module?: string
          owner_id?: string
          reference?: string
        }
        Relationships: []
      }
      plant_batches: {
        Row: {
          batch_date: string
          chemical_code: string
          created_at: string
          id: string
          input_quantity: number
          input_unit: string
          notes: string
          operator_name: string
          output_quantity: number
          output_unit: string
          owner_id: string
          record_code: string
          status: string
        }
        Insert: {
          batch_date: string
          chemical_code: string
          created_at?: string
          id?: string
          input_quantity: number
          input_unit: string
          notes?: string
          operator_name?: string
          output_quantity: number
          output_unit: string
          owner_id: string
          record_code: string
          status: string
        }
        Update: {
          batch_date?: string
          chemical_code?: string
          created_at?: string
          id?: string
          input_quantity?: number
          input_unit?: string
          notes?: string
          operator_name?: string
          output_quantity?: number
          output_unit?: string
          owner_id?: string
          record_code?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_batches_owner_id_chemical_code_fkey"
            columns: ["owner_id", "chemical_code"]
            isOneToOne: false
            referencedRelation: "plant_chemicals"
            referencedColumns: ["owner_id", "record_code"]
          },
        ]
      }
      plant_chemicals: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          location: string
          minimum: number
          name: string
          owner_id: string
          quantity: number
          record_code: string
          unit: string
          updated: string
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          location: string
          minimum?: number
          name: string
          owner_id: string
          quantity?: number
          record_code: string
          unit: string
          updated?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          location?: string
          minimum?: number
          name?: string
          owner_id?: string
          quantity?: number
          record_code?: string
          unit?: string
          updated?: string
        }
        Relationships: []
      }
      plant_documents: {
        Row: {
          category: string
          chemical: string | null
          created_at: string
          document_date: string
          id: string
          mime_type: string | null
          name: string
          owner_id: string
          quantity: string | null
          record_code: string
          reference: string | null
          remarks: string | null
          status: string
          storage_path: string | null
          unit: string | null
        }
        Insert: {
          category: string
          chemical?: string | null
          created_at?: string
          document_date: string
          id?: string
          mime_type?: string | null
          name: string
          owner_id: string
          quantity?: string | null
          record_code: string
          reference?: string | null
          remarks?: string | null
          status: string
          storage_path?: string | null
          unit?: string | null
        }
        Update: {
          category?: string
          chemical?: string | null
          created_at?: string
          document_date?: string
          id?: string
          mime_type?: string | null
          name?: string
          owner_id?: string
          quantity?: string | null
          record_code?: string
          reference?: string | null
          remarks?: string | null
          status?: string
          storage_path?: string | null
          unit?: string | null
        }
        Relationships: []
      }
      plant_stock_movements: {
        Row: {
          chemical_code: string
          created_at: string
          id: string
          movement_date: string
          movement_type: string
          owner_id: string
          quantity: number
          record_code: string
          reference: string
          remarks: string
        }
        Insert: {
          chemical_code: string
          created_at?: string
          id?: string
          movement_date: string
          movement_type: string
          owner_id: string
          quantity: number
          record_code: string
          reference?: string
          remarks?: string
        }
        Update: {
          chemical_code?: string
          created_at?: string
          id?: string
          movement_date?: string
          movement_type?: string
          owner_id?: string
          quantity?: number
          record_code?: string
          reference?: string
          remarks?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_stock_movements_owner_id_chemical_code_fkey"
            columns: ["owner_id", "chemical_code"]
            isOneToOne: false
            referencedRelation: "plant_chemicals"
            referencedColumns: ["owner_id", "record_code"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      record_plant_movement: {
        Args: {
          p_chemical_code: string
          p_movement_type: string
          p_quantity: number
          p_movement_date: string
          p_reference: string
          p_remarks?: string
        }
        Returns: undefined
      }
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
