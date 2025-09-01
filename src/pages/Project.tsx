import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import AnnouncementCard from '../components/AnnouncementCard';
import { FolderOpen, Users, Building, Calendar, Grid, List, Plus, ArrowRight } from 'lucide-react';
import { Announcement } from '../types';

const Project: React.FC = () => {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const subcategories = [
    { id: 'all', label: 'Tous', icon: <FolderOpen className="h-4 w-4" /> },
    { id: 'collaboration', label: 'Collaboration', icon: <Users className="h-4 w-4" /> },
    { id: 'association', label: 'Association', icon: <Building className="h-4 w-4" /> },
    { id: 'startup', label: 'Startup', icon: <Building className="h-4 w-4" /> },
    { id: 'event', label: 'Événement', icon: <Calendar className="h-4 w-4" /> }
  ];

  // Mock data
  const mockAnnouncements: Announcement[] = [
    {
      id: '1',
      userId: 'user1',
      type: 'project',
      category: { main: 'project', sub: 'collaboration' },
      subcategory: 'collaboration',
      title: 'Court-métrage - Équipe complète recherchée',
      description: 'Recherche une équipe complète pour réaliser un court-métrage de 15 minutes.',
      location: 'Paris, France',
      coordinates: { lat: 48.8566, lng: 2.3522 },
      radius: 50,
      date: new Date('2024-02-15'),
      deadline: new Date('2024-02-10'),
      isUrgent: true,
      compensation: 'collaboration',
      compensationDetails: 'Partage des bénéfices',
      skills: ['Cinéma', 'Réalisation', 'Production'],
      tags: ['Court-métrage', 'Cinéma', 'Collaboration'],
      mediaUrls: ['https://images.unsplash.com/photo-1489599835382-957593cb2371?w=400&h=300&fit=crop'],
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
      type: 'project',
      category: { main: 'project', sub: 'startup' },
      subcategory: 'startup',
      title: 'Startup tech - Développeur et designer recherchés',
      description: 'Recherche un développeur et un designer pour rejoindre une startup tech innovante.',
      location: 'Lyon, France',
      coordinates: { lat: 45.7578, lng: 4.8320 },
      radius: 100,
      date: new Date('2024-02-20'),
      isUrgent: false,
      compensation: 'partnership',
      compensationDetails: 'Actions de l\'entreprise',
      skills: ['Développement', 'Design', 'Startup'],
      tags: ['Startup', 'Tech', 'Partenariat'],
      mediaUrls: ['https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop'],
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
              <FolderOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Projet</h1>
              <p className="text-muted-foreground">
                Projets collaboratifs et associatifs
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{mockAnnouncements.length}</div>
                <div className="text-sm text-muted-foreground">Projets actifs</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">434</div>
                <div className="text-sm text-muted-foreground">Vues totales</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">20</div>
                <div className="text-sm text-muted-foreground">Candidatures</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground">Collaborations</div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button asChild>
              <Link to="/publish">
                <Plus className="h-4 w-4 mr-2" />
                Publier un projet
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/discover">
                Voir tous les projets
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Subcategories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Sous-catégories</h2>
          <div className="flex flex-wrap gap-2">
            {subcategories.map((subcategory) => (
              <button
                key={subcategory.id}
                onClick={() => setSelectedSubcategory(subcategory.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                  selectedSubcategory === subcategory.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-foreground border-border hover:bg-accent'
                }`}
              >
                {subcategory.icon}
                {subcategory.label}
              </button>
            ))}
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            Projets {selectedSubcategory !== 'all' && `- ${subcategories.find(s => s.id === selectedSubcategory)?.label}`}
          </h2>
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

        {/* Announcements */}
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
              <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun projet trouvé</h3>
              <p className="text-muted-foreground mb-4">
                Aucun projet dans cette sous-catégorie pour le moment
              </p>
              <Button asChild>
                <Link to="/publish">
                  <Plus className="h-4 w-4 mr-2" />
                  Publier un projet
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Project;
