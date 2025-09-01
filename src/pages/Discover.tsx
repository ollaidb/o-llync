import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import AnnouncementCard from '../components/AnnouncementCard';
import { Search, MapPin, Users, Building, Star, Grid, List } from 'lucide-react';
import { Announcement, CompensationType } from '../types';

const Discover: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCompensation, setSelectedCompensation] = useState<string>('all');

  // Mock data - in a real app, this would come from an API
  const mockAnnouncements: Announcement[] = [
    {
      id: '1',
      userId: 'user1',
      type: 'simple',
      category: { main: 'creation', sub: 'photo' },
      subcategory: 'photo',
      title: 'Recherche photographe pour shooting mode',
      description: 'Nous cherchons un photographe expérimenté pour un shooting mode professionnel. Le projet comprend 2 jours de shooting avec une équipe de 5 modèles. Matériel fourni sur place.',
      location: 'Paris, France',
      coordinates: { lat: 48.8566, lng: 2.3522 },
      radius: 50,
      date: new Date('2024-02-15'),
      deadline: new Date('2024-02-10'),
      isUrgent: true,
      compensation: 'paid',
      compensationDetails: '500€/jour',
      skills: ['Photographie', 'Lighting', 'Portrait'],
      tags: ['Mode', 'Professionnel', 'Studio'],
      mediaUrls: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'],
      status: 'active',
      viewCount: 245,
      likeCount: 18,
      applicationCount: 12,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-20')
    },
    {
      id: '2',
      userId: 'user2',
      type: 'simple',
      category: { main: 'service', sub: 'editing' },
      subcategory: 'editing',
      title: 'Éditeur vidéo pour vlog YouTube',
      description: 'Créateur YouTube cherche un éditeur vidéo pour éditer des vlogs hebdomadaires. Style dynamique et moderne, durée 10-15 minutes par vidéo.',
      location: 'Lyon, France',
      coordinates: { lat: 45.7578, lng: 4.8320 },
      radius: 100,
      date: new Date('2024-02-20'),
      isUrgent: false,
      compensation: 'collaboration',
      compensationDetails: 'Partage des revenus',
      skills: ['Premiere Pro', 'After Effects', 'YouTube'],
      tags: ['Vlog', 'YouTube', 'Créateur'],
      mediaUrls: ['https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=300&fit=crop'],
      status: 'active',
      viewCount: 189,
      likeCount: 23,
      applicationCount: 8,
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-18')
    },
    {
      id: '3',
      userId: 'user3',
      type: 'project',
      category: { main: 'project', sub: 'collaboration' },
      subcategory: 'collaboration',
      title: 'Court-métrage - Équipe complète recherchée',
      description: 'Réalisation d\'un court-métrage de 15 minutes. Recherche d\'une équipe complète : réalisateur, acteurs, techniciens, monteur. Projet collaboratif.',
      location: 'Marseille, France',
      coordinates: { lat: 43.2965, lng: 5.3698 },
      radius: 80,
      date: new Date('2024-03-01'),
      deadline: new Date('2024-02-25'),
      isUrgent: true,
      compensation: 'volunteer',
      compensationDetails: 'Projet bénévole',
      skills: ['Cinéma', 'Réalisation', 'Acting'],
      tags: ['Court-métrage', 'Cinéma', 'Collaboration'],
      mediaUrls: ['https://images.unsplash.com/photo-1489599832529-2c8e3b4c2c3d?w=400&h=300&fit=crop'],
      status: 'active',
      viewCount: 312,
      likeCount: 45,
      applicationCount: 25,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '4',
      userId: 'user4',
      type: 'simple',
      category: { main: 'figurant', sub: 'model' },
      subcategory: 'model',
      title: 'Modèle pour shooting photo artistique',
      description: 'Photographe cherche modèle pour série photo artistique. Thème : urban style. Séance de 3 heures, ambiance décontractée.',
      location: 'Bordeaux, France',
      coordinates: { lat: 44.8378, lng: -0.5792 },
      radius: 30,
      date: new Date('2024-02-12'),
      isUrgent: false,
      compensation: 'service-exchange',
      compensationDetails: 'Photos contre pose',
      skills: ['Pose', 'Artistique', 'Urban'],
      tags: ['Modèle', 'Artistique', 'Urban'],
      mediaUrls: ['https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=300&fit=crop'],
      status: 'active',
      viewCount: 156,
      likeCount: 12,
      applicationCount: 6,
      createdAt: new Date('2024-01-22'),
      updatedAt: new Date('2024-01-22')
    }
  ];

  const categories = [
    { id: 'all', label: 'Toutes', icon: <Star className="h-4 w-4" /> },
    { id: 'creation', label: 'Création', icon: <Building className="h-4 w-4" /> },
    { id: 'service', label: 'Service', icon: <Users className="h-4 w-4" /> },
    { id: 'figurant', label: 'Figurant', icon: <MapPin className="h-4 w-4" /> },
    { id: 'project', label: 'Projet', icon: <Star className="h-4 w-4" /> }
  ];

  const compensations = [
    { id: 'all', label: 'Tous' },
    { id: 'paid', label: 'Payé' },
    { id: 'volunteer', label: 'Bénévole' },
    { id: 'service-exchange', label: 'Service contre service' },
    { id: 'collaboration', label: 'Collaboration' },
    { id: 'partnership', label: 'Partenariat' }
  ];

  // Cette fonction sera utilisée plus tard pour les filtres avancés
  const handleFilterToggle = (filterId: string) => {
    setSelectedFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
  };

  const handleLike = (announcementId: string) => {
    console.log('Like announcement:', announcementId);
  };

  const handleSave = (announcementId: string) => {
    console.log('Save announcement:', announcementId);
  };

  const handleShare = (announcementId: string) => {
    console.log('Share announcement:', announcementId);
  };

  const handleApply = (announcementId: string) => {
    console.log('Apply to announcement:', announcementId);
  };

  const handleMessage = (announcementId: string) => {
    console.log('Message about announcement:', announcementId);
  };

  const filteredAnnouncements = mockAnnouncements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || announcement.category.main === selectedCategory;
    
    const matchesCompensation = selectedCompensation === 'all' || announcement.compensation === selectedCompensation;
    
    const matchesFilters = selectedFilters.length === 0 || 
                          selectedFilters.some(filter => 
                            announcement.skills.some(skill => skill.toLowerCase().includes(filter)) ||
                            announcement.tags.some(tag => tag.toLowerCase().includes(filter))
                          );
    
    return matchesSearch && matchesCategory && matchesCompensation && matchesFilters;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Découvrir les annonces</h1>
          <p className="text-muted-foreground">
            Trouvez des opportunités de collaboration et de création
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par titre, description, compétences..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2"
              >
                {category.icon}
                {category.label}
              </Button>
            ))}
          </div>

          {/* Compensation Filters */}
          <div className="flex flex-wrap gap-2">
            {compensations.map(compensation => (
              <Button
                key={compensation.id}
                variant={selectedCompensation === compensation.id ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setSelectedCompensation(compensation.id)}
              >
                {compensation.label}
              </Button>
            ))}
          </div>

          {/* View Toggle and Results Count */}
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              {filteredAnnouncements.length} annonce{filteredAnnouncements.length > 1 ? 's' : ''} trouvée{filteredAnnouncements.length > 1 ? 's' : ''}
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredAnnouncements.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
          }>
            {filteredAnnouncements.map(announcement => (
              <AnnouncementCard
                key={announcement.id}
                announcement={announcement}
                onLike={handleLike}
                onSave={handleSave}
                onShare={handleShare}
                onApply={handleApply}
                onMessage={handleMessage}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune annonce trouvée</h3>
              <p className="text-muted-foreground">
                Essayez de modifier vos critères de recherche ou vos filtres
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Discover;
