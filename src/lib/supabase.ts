import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://abmtxvyycskskmnmlniq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFibXR4dnl5Y3Nsc2ttbm1sbmlxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyOTAyNDYsImV4cCI6MjA2Mzg2NjI0Nn0.oUz9VQxd5waFJ6Hoj1c5AcvrcqnqYnGYa6iMTUOYumU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour les données Supabase
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url?: string;
          bio?: string;
          location?: string;
          rating?: number;
          review_count?: number;
          is_verified?: boolean;
          is_public?: boolean;
          hourly_rate?: number;
          social_links?: {
            instagram?: string;
            tiktok?: string;
            youtube?: string;
            linkedin?: string;
            portfolio?: string;
          };
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          avatar_url?: string;
          bio?: string;
          location?: string;
          rating?: number;
          review_count?: number;
          is_verified?: boolean;
          is_public?: boolean;
          hourly_rate?: number;
          social_links?: {
            instagram?: string;
            tiktok?: string;
            youtube?: string;
            linkedin?: string;
            portfolio?: string;
          };
        };
        Update: {
          email?: string;
          full_name?: string;
          avatar_url?: string;
          bio?: string;
          location?: string;
          rating?: number;
          review_count?: number;
          is_verified?: boolean;
          is_public?: boolean;
          hourly_rate?: number;
          social_links?: {
            instagram?: string;
            tiktok?: string;
            youtube?: string;
            linkedin?: string;
            portfolio?: string;
          };
        };
      };
      announcements: {
        Row: {
          id: string;
          user_id: string;
          type: 'simple' | 'project';
          category: {
            main: string;
            sub: string;
          };
          subcategory: string;
          title: string;
          description: string;
          location: string;
          coordinates: {
            lat: number;
            lng: number;
          };
          radius: number;
          date: string;
          deadline?: string;
          is_urgent: boolean;
          compensation: 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';
          compensation_details?: string;
          skills: string[];
          tags: string[];
          media_urls: string[];
          status: 'active' | 'inactive' | 'completed';
          view_count: number;
          like_count: number;
          application_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          type: 'simple' | 'project';
          category: {
            main: string;
            sub: string;
          };
          subcategory: string;
          title: string;
          description: string;
          location: string;
          coordinates: {
            lat: number;
            lng: number;
          };
          radius: number;
          date: string;
          deadline?: string;
          is_urgent: boolean;
          compensation: 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';
          compensation_details?: string;
          skills: string[];
          tags: string[];
          media_urls: string[];
          status?: 'active' | 'inactive' | 'completed';
        };
        Update: {
          type?: 'simple' | 'project';
          category?: {
            main: string;
            sub: string;
          };
          subcategory?: string;
          title?: string;
          description?: string;
          location?: string;
          coordinates?: {
            lat: number;
            lng: number;
          };
          radius?: number;
          date?: string;
          deadline?: string;
          is_urgent?: boolean;
          compensation?: 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';
          compensation_details?: string;
          skills?: string[];
          tags?: string[];
          media_urls?: string[];
          status?: 'active' | 'inactive' | 'completed';
          view_count?: number;
          like_count?: number;
          application_count?: number;
        };
      };
      project_roles: {
        Row: {
          id: string;
          announcement_id: string;
          title: string;
          description: string;
          requirements: string[];
          status: 'available' | 'occupied';
          assigned_user_id?: string;
          compensation: 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';
          compensation_details?: string;
          created_at: string;
        };
        Insert: {
          announcement_id: string;
          title: string;
          description: string;
          requirements: string[];
          status?: 'available' | 'occupied';
          assigned_user_id?: string;
          compensation: 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';
          compensation_details?: string;
        };
        Update: {
          title?: string;
          description?: string;
          requirements?: string[];
          status?: 'available' | 'occupied';
          assigned_user_id?: string;
          compensation?: 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';
          compensation_details?: string;
        };
      };
      applications: {
        Row: {
          id: string;
          announcement_id: string;
          user_id: string;
          project_role_id?: string;
          message: string;
          status: 'pending' | 'accepted' | 'rejected';
          created_at: string;
        };
        Insert: {
          announcement_id: string;
          user_id: string;
          project_role_id?: string;
          message: string;
          status?: 'pending' | 'accepted' | 'rejected';
        };
        Update: {
          message?: string;
          status?: 'pending' | 'accepted' | 'rejected';
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          announcement_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          announcement_id: string;
        };
        Update: {};
      };
      likes: {
        Row: {
          id: string;
          user_id: string;
          announcement_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          announcement_id: string;
        };
        Update: {};
      };
    };
  };
}
