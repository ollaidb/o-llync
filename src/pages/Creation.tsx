import React, { useState } from 'react';

import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import AnnouncementCard from '../components/AnnouncementCard';
import { Camera, Video, Filter, Grid, List, Plus, ArrowRight } from 'lucide-react';
import { Announcement } from '../types';

const Creation: React.FC = () => {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const subcategories = [
    { id: 'all', label: 'Toutes', icon: <Camera className="h-4 w-4" /> },
    { id: 'photo', label: 'Photo', icon: <Camera className="h-4 w-4" /> },
    { id: 'video', label: 'Vidéo', icon: <Video className="h-4 w-4" /> },
    { id: 'montage', label: 'Montage', icon: <Video className="h-4 w-4" /> },
    { id: 'vfx', label: 'VFX', icon: <Video className="h-4 w-4" /> }
  ];

  // Mock data
  const mockAnnouncements: Announcement[] = [
    {
      id: '1',
      userId: 'user1',
      type: 'simple',
      category: { main: 'creation', sub: 'photo' },
      subcategory: 'photo',
      title: 'Recherche photographe pour shooting mode',
      description: 'Nous cherchons un photographe expérimenté pour un shooting mode professionnel.',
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
      category: { main: 'creation', sub: 'video' },
      subcategory: 'video',
      title: 'Vidéaste pour événement corporate',
      description: 'Recherche un vidéaste pour filmer un événement corporate de 2 jours.',
      location: 'Lyon, France',
      coordinates: { lat: 45.7578, lng: 4.8320 },
      radius: 100,
      date: new Date('2024-02-20'),
      isUrgent: false,
      compensation: 'paid',
      compensationDetails: '800€/jour',
      skills: ['Vidéo', 'Événementiel', 'Corporate'],
      tags: ['Événement', 'Corporate', 'Professionnel'],
      mediaUrls: ['https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=300&fit=crop'],
      status: 'active',
      viewCount: 189,
      likeCount: 23,
      applicationCount: 8,
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-18')
    }
  ];

  const filteredAnnouncements = selectedSubcategory === 'all' 
    ? mockAnnouncements 
    : mockAnnouncements.filter(announcement => announcement.subcategory === selectedSubcategory);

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

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Camera className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Création</h1>
              <p className="text-muted-foreground">
                Photo, vidéo, montage et effets spéciaux
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Button asChild>
              <Link to="/publish">
                <Plus className="h-4 w-4 mr-2" />
                Publier une annonce
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/discover">
                Voir toutes les annonces
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Subcategories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Sous-catégories</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {subcategories.map(subcategory => (
              <Button
                key={subcategory.id}
                variant={selectedSubcategory === subcategory.id ? 'primary' : 'outline'}
                className="h-20 flex-col gap-2"
                onClick={() => setSelectedSubcategory(subcategory.id)}
              >
                {subcategory.icon}
                <span className="text-sm">{subcategory.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Camera className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">156</div>
                  <div className="text-sm text-muted-foreground">Annonces actives</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
                  <Video className="h-4 w-4 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold">89</div>
                  <div className="text-sm text-muted-foreground">Collaborations</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Filter className="h-4 w-4 text-warning" />
                </div>
                <div>
                  <div className="text-2xl font-bold">23</div>
                  <div className="text-sm text-muted-foreground">Urgentes</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Plus className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="text-2xl font-bold">1.2k</div>
                  <div className="text-sm text-muted-foreground">Créateurs</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">
              Annonces {selectedSubcategory !== 'all' && `- ${subcategories.find(s => s.id === selectedSubcategory)?.label}`}
            </h2>
            <div className="text-sm text-muted-foreground">
              {filteredAnnouncements.length} annonce{filteredAnnouncements.length > 1 ? 's' : ''} trouvée{filteredAnnouncements.length > 1 ? 's' : ''}
            </div>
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
              <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune annonce trouvée</h3>
              <p className="text-muted-foreground mb-4">
                Aucune annonce disponible dans cette sous-catégorie pour le moment
              </p>
              <Button onClick={() => setSelectedSubcategory('all')}>
                Voir toutes les annonces
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Load More */}
        {filteredAnnouncements.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              Voir plus d'annonces
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Creation;
