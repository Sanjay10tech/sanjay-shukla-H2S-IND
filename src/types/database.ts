export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          favorite_cultures: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          favorite_cultures?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          favorite_cultures?: string[];
          updated_at?: string;
        };
        Relationships: [];
      };
      saved_trips: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          destination: string;
          duration: string | null;
          budget: string | null;
          interests: string | null;
          ai_response: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          destination: string;
          duration?: string | null;
          budget?: string | null;
          interests?: string | null;
          ai_response: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          destination?: string;
          duration?: string | null;
          budget?: string | null;
          interests?: string | null;
          ai_response?: string;
        };
        Relationships: [];
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          feature_type: string;
          title: string;
          query_params: Json;
          ai_response: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          feature_type: string;
          title: string;
          query_params?: Json;
          ai_response: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          feature_type?: string;
          query_params?: Json;
          ai_response?: string;
        };
        Relationships: [];
      };
      trip_history: {
        Row: {
          id: string;
          user_id: string;
          feature_type: string;
          query_params: Json;
          ai_response: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          feature_type: string;
          query_params?: Json;
          ai_response?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          feature_type?: string;
          query_params?: Json;
          ai_response?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
