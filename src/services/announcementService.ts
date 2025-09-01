import { supabase } from '../lib/supabase';
import { Database } from '../lib/supabase';

type Announcement = Database['public']['Tables']['announcements']['Row'];
type AnnouncementInsert = Database['public']['Tables']['announcements']['Insert'];
type AnnouncementUpdate = Database['public']['Tables']['announcements']['Update'];

export const announcementService = {
  // Récupérer toutes les annonces
  async getAllAnnouncements() {
    const { data, error } = await supabase
      .from('announcements')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url,
          rating,
          review_count,
          is_verified,
          location
        )
      `)
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  },

  // Récupérer une annonce par ID
  async getAnnouncementById(id: string) {
    const { data, error } = await supabase
      .from('announcements')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url,
          rating,
          review_count,
          is_verified,
          location,
          bio,
          social_links
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      throw error;
    }

    return data;
  },

  // Récupérer les annonces par catégorie
  async getAnnouncementsByCategory(category: string) {
    const { data, error } = await supabase
      .from('announcements')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url,
          rating,
          review_count,
          is_verified,
          location
        )
      `)
      .eq('status', 'active')
      .eq('category->main', category)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  },

  // Récupérer les annonces par sous-catégorie
  async getAnnouncementsBySubcategory(subcategory: string) {
    const { data, error } = await supabase
      .from('announcements')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url,
          rating,
          review_count,
          is_verified,
          location
        )
      `)
      .eq('status', 'active')
      .eq('subcategory', subcategory)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  },

  // Rechercher des annonces
  async searchAnnouncements(query: string, filters?: {
    category?: string;
    compensation?: string;
    location?: string;
    isUrgent?: boolean;
  }) {
    let queryBuilder = supabase
      .from('announcements')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url,
          rating,
          review_count,
          is_verified,
          location
        )
      `)
      .eq('status', 'active');

    // Recherche par texte
    if (query) {
      queryBuilder = queryBuilder.or(`title.ilike.%${query}%,description.ilike.%${query}%`);
    }

    // Filtres
    if (filters?.category) {
      queryBuilder = queryBuilder.eq('category->main', filters.category);
    }

    if (filters?.compensation) {
      queryBuilder = queryBuilder.eq('compensation', filters.compensation);
    }

    if (filters?.location) {
      queryBuilder = queryBuilder.ilike('location', `%${filters.location}%`);
    }

    if (filters?.isUrgent) {
      queryBuilder = queryBuilder.eq('is_urgent', true);
    }

    const { data, error } = await queryBuilder.order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  },

  // Créer une nouvelle annonce
  async createAnnouncement(announcement: AnnouncementInsert) {
    const { data, error } = await supabase
      .from('announcements')
      .insert(announcement)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  },

  // Mettre à jour une annonce
  async updateAnnouncement(id: string, updates: AnnouncementUpdate) {
    const { data, error } = await supabase
      .from('announcements')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  },

  // Supprimer une annonce
  async deleteAnnouncement(id: string) {
    const { error } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id);

    if (error) {
      throw error;
    }
  },

  // Incrémenter le compteur de vues
  async incrementViewCount(id: string) {
    const { error } = await supabase
      .from('announcements')
      .update({ view_count: supabase.rpc('increment') })
      .eq('id', id);

    if (error) {
      throw error;
    }
  },

  // Gérer les likes
  async toggleLike(announcementId: string, userId: string) {
    // Vérifier si l'utilisateur a déjà liké
    const { data: existingLike } = await supabase
      .from('likes')
      .select('id')
      .eq('announcement_id', announcementId)
      .eq('user_id', userId)
      .single();

    if (existingLike) {
      // Supprimer le like
      await supabase
        .from('likes')
        .delete()
        .eq('announcement_id', announcementId)
        .eq('user_id', userId);

      // Décrémenter le compteur
      await supabase
        .from('announcements')
        .update({ like_count: supabase.rpc('decrement') })
        .eq('id', announcementId);
    } else {
      // Ajouter le like
      await supabase
        .from('likes')
        .insert({
          announcement_id: announcementId,
          user_id: userId,
        });

      // Incrémenter le compteur
      await supabase
        .from('announcements')
        .update({ like_count: supabase.rpc('increment') })
        .eq('id', announcementId);
    }
  },

  // Gérer les favoris
  async toggleFavorite(announcementId: string, userId: string) {
    // Vérifier si l'utilisateur a déjà favorisé
    const { data: existingFavorite } = await supabase
      .from('favorites')
      .select('id')
      .eq('announcement_id', announcementId)
      .eq('user_id', userId)
      .single();

    if (existingFavorite) {
      // Supprimer le favori
      await supabase
        .from('favorites')
        .delete()
        .eq('announcement_id', announcementId)
        .eq('user_id', userId);
    } else {
      // Ajouter le favori
      await supabase
        .from('favorites')
        .insert({
          announcement_id: announcementId,
          user_id: userId,
        });
    }
  },

  // Récupérer les favoris d'un utilisateur
  async getUserFavorites(userId: string) {
    const { data, error } = await supabase
      .from('favorites')
      .select(`
        *,
        announcements (
          *,
          profiles:user_id (
            id,
            full_name,
            avatar_url,
            rating,
            review_count,
            is_verified,
            location
          )
        )
      `)
      .eq('user_id', userId);

    if (error) {
      throw error;
    }

    return data;
  },

  // Récupérer les annonces d'un utilisateur
  async getUserAnnouncements(userId: string) {
    const { data, error } = await supabase
      .from('announcements')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url,
          rating,
          review_count,
          is_verified,
          location
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  },
};
