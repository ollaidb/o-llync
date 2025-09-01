import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import AnnouncementCard from '../components/AnnouncementCard';
import { 
  Search as SearchIcon, 
  MapPin, 
  Filter, 
  SlidersHorizontal, 
  Grid, 
  List, 
  Calendar,
  DollarSign,
  Users,
  Star,
  X,
  ChevronDown
} from 'lucide-react';
import { Announcement, CompensationType } from '../types';

const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [radius, setRadius] = useState(50);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCompensation, setSelectedCompensation] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('all');
  const [isUrgent, setIsUrgent] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [sortBy, setSortBy] = useState<string>('recent');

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
    // Ajoutez plus d'annonces mock ici
  ];

  const categories = [
    { id: 'all', label: 'Toutes les catégories' },
    { id: 'creation', label: 'Création' },
    { id: 'service', label: 'Service' },
    { id: 'figurant', label: 'Figurant' },
    { id: 'project', label: 'Projet' }
  ];

  const compensations = [
    { id: 'all', label: 'Tous les types' },
    { id: 'paid', label: 'Payé' },
    { id: 'volunteer', label: 'Bénévole' },
    { id: 'service-exchange', label: 'Service contre service' },
    { id: 'collaboration', label: 'Collaboration' },
    { id: 'partnership', label: 'Partenariat' }
  ];

  const dateRanges = [
    { id: 'all', label: 'Toutes les dates' },
    { id: 'today', label: 'Aujourd\'hui' },
    { id: 'week', label: 'Cette semaine' },
    { id: 'month', label: 'Ce mois' },
    { id: 'custom', label: 'Période personnalisée' }
  ];

  const sortOptions = [
    { id: 'recent', label: 'Plus récentes' },
    { id: 'urgent', label: 'Urgentes en premier' },
    { id: 'popular', label: 'Plus populaires' },
    { id: 'nearby', label: 'Plus proches' }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique de recherche
    console.log('Recherche:', { searchQuery, location, radius, selectedCategory, selectedCompensation });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setLocation('');
    setRadius(50);
    setSelectedCategory('all');
    setSelectedCompensation('all');
    setDateRange('all');
    setIsUrgent(false);
    setSortBy('recent');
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

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Recherche avancée</h1>
          <p className="text-muted-foreground">
            Trouvez des opportunités de collaboration avec des filtres précis
          </p>
        </div>

        {/* Search Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SearchIcon className="h-5 w-5" />
              Recherche
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Main Search */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Mots-clés, compétences..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Localisation"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    <SearchIcon className="h-4 w-4 mr-2" />
                    Rechercher
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filtres
                  </Button>
                </div>
              </div>

              {/* Advanced Filters */}
              {showAdvancedFilters && (
                <div className="border-t pt-4 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Category */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Catégorie</label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full p-2 border rounded-md bg-background"
                      >
                        {categories.map(category => (
                          <option key={category.id} value={category.id}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Compensation */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Rémunération</label>
                      <select
                        value={selectedCompensation}
                        onChange={(e) => setSelectedCompensation(e.target.value)}
                        className="w-full p-2 border rounded-md bg-background"
                      >
                        {compensations.map(compensation => (
                          <option key={compensation.id} value={compensation.id}>
                            {compensation.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date Range */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Période</label>
                      <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="w-full p-2 border rounded-md bg-background"
                      >
                        {dateRanges.map(range => (
                          <option key={range.id} value={range.id}>
                            {range.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Sort By */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Trier par</label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full p-2 border rounded-md bg-background"
                      >
                        {sortOptions.map(option => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Additional Filters */}
                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="urgent"
                        checked={isUrgent}
                        onChange={(e) => setIsUrgent(e.target.checked)}
                        className="rounded"
                      />
                      <label htmlFor="urgent" className="text-sm">
                        Annonces urgentes uniquement
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-sm">Rayon:</label>
                      <input
                        type="range"
                        min="10"
                        max="200"
                        value={radius}
                        onChange={(e) => setRadius(Number(e.target.value))}
                        className="w-24"
                      />
                      <span className="text-sm">{radius} km</span>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      onClick={clearFilters}
                      className="text-sm"
                    >
                      <X className="h-4 w-4 mr-1" />
                      Effacer les filtres
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-muted-foreground">
            {mockAnnouncements.length} annonce{mockAnnouncements.length > 1 ? 's' : ''} trouvée{mockAnnouncements.length > 1 ? 's' : ''}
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
        {mockAnnouncements.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
          }>
            {mockAnnouncements.map(announcement => (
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
              <SearchIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune annonce trouvée</h3>
              <p className="text-muted-foreground mb-4">
                Essayez de modifier vos critères de recherche
              </p>
              <Button onClick={clearFilters}>
                Effacer les filtres
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Load More */}
        {mockAnnouncements.length > 0 && (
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

export default Search;
