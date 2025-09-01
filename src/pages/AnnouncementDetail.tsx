import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Eye, 
  Heart, 
  Users, 
  MessageCircle, 
  Bookmark,
  Share2,
  AlertTriangle,
  Star,
  User,
  Phone,
  Mail,
  Globe,
  ArrowLeft,
  Download,
  ExternalLink
} from 'lucide-react';
import { Announcement, ProjectRole, CompensationType } from '../types';

const AnnouncementDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Mock data - in a real app, this would come from an API
  const announcement: Announcement = {
    id: '1',
    userId: 'user1',
    type: 'project',
    category: { main: 'project', sub: 'collaboration' },
    subcategory: 'collaboration',
    title: 'Court-métrage - Équipe complète recherchée',
    description: `Réalisation d'un court-métrage de 15 minutes sur le thème de l'urbanisme moderne. 
    
    Synopsis : Une jeune architecte découvre que ses plans révolutionnaires pour une ville du futur cachent un secret qui pourrait changer l'humanité.
    
    Nous recherchons une équipe complète pour ce projet collaboratif qui sera présenté dans plusieurs festivals internationaux.
    
    Le projet comprend :
    - 3 semaines de tournage
    - Budget de 15 000€
    - Équipement professionnel fourni
    - Logement et repas inclus
    - Participation aux festivals`,
    location: 'Marseille, France',
    coordinates: { lat: 43.2965, lng: 5.3698 },
    radius: 80,
    date: new Date('2024-03-01'),
    deadline: new Date('2024-02-25'),
    isUrgent: true,
    compensation: 'volunteer',
    compensationDetails: 'Projet bénévole avec partage des revenus festival',
    skills: ['Cinéma', 'Réalisation', 'Acting', 'Technique', 'Production'],
    tags: ['Court-métrage', 'Cinéma', 'Collaboration', 'Festival'],
    mediaUrls: [
      'https://images.unsplash.com/photo-1489599832529-2c8e3b4c2c3d?w=800&h=400&fit=crop',
      'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&h=400&fit=crop'
    ],
    status: 'active',
    viewCount: 312,
    likeCount: 45,
    applicationCount: 25,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  };

  const projectRoles: ProjectRole[] = [
    {
      id: 'role1',
      announcementId: '1',
      title: 'Réalisateur/trice',
      description: 'Diriger la réalisation artistique du film, superviser l\'équipe technique et artistique.',
      requirements: ['Expérience en réalisation', 'Portfolio de projets', 'Disponibilité complète'],
      status: 'available',
      compensation: 'volunteer',
      compensationDetails: 'Partage des revenus'
    },
    {
      id: 'role2',
      announcementId: '1',
      title: 'Acteur/trice principal(e)',
      description: 'Interpréter le rôle principal de l\'architecte.',
      requirements: ['Expérience en acting', 'Physique 25-35 ans', 'Disponibilité complète'],
      status: 'occupied',
      assignedUserId: 'user123',
      compensation: 'volunteer',
      compensationDetails: 'Partage des revenus'
    },
    {
      id: 'role3',
      announcementId: '1',
      title: 'Chef opérateur',
      description: 'Gérer la direction photo et l\'éclairage.',
      requirements: ['Expérience en cinéma', 'Maîtrise des caméras', 'Portfolio'],
      status: 'available',
      compensation: 'volunteer',
      compensationDetails: 'Partage des revenus'
    }
  ];

  const user = {
    id: 'user1',
    name: 'Marie Dubois',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    rating: 4.8,
    reviewCount: 23,
    isVerified: true,
    location: 'Marseille, France',
    bio: 'Réalisatrice passionnée par le cinéma d\'auteur. J\'ai réalisé plusieurs courts-métrages primés dans des festivals internationaux.',
    socialLinks: {
      instagram: 'https://instagram.com/mariedubois',
      portfolio: 'https://mariedubois.com'
    }
  };

  const getCompensationLabel = (type: CompensationType): string => {
    switch (type) {
      case 'paid': return 'Payé';
      case 'volunteer': return 'Bénévole';
      case 'service-exchange': return 'Service contre service';
      case 'collaboration': return 'Collaboration';
      case 'partnership': return 'Partenariat';
      default: return type;
    }
  };

  const getCompensationVariant = (type: CompensationType): 'primary' | 'secondary' | 'success' | 'warning' => {
    switch (type) {
      case 'paid': return 'success';
      case 'volunteer': return 'secondary';
      case 'service-exchange': return 'warning';
      case 'collaboration': return 'primary';
      case 'partnership': return 'primary';
      default: return 'secondary';
    }
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    // Logique de partage
    console.log('Share announcement');
  };

  const handleApply = () => {
    // Logique de candidature
    console.log('Apply to announcement');
  };

  const handleMessage = () => {
    // Logique de message
    console.log('Message user');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/discover">
            <Button variant="ghost" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour aux annonces
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="primary">Projet</Badge>
                      {announcement.isUrgent && (
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Urgent
                        </Badge>
                      )}
                    </div>
                    <h1 className="text-2xl font-bold mb-2">{announcement.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {announcement.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(announcement.date)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Date limite : {formatDate(announcement.deadline!)}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLike}
                      className={isLiked ? 'text-red-500' : ''}
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSave}
                      className={isSaved ? 'text-blue-500' : ''}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Images */}
            {announcement.mediaUrls.length > 0 && (
              <Card>
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                    {announcement.mediaUrls.map((url, index) => (
                      <img
                        key={index}
                        src={url}
                        alt={`Image ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {announcement.description.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Project Roles (if project type) */}
            {announcement.type === 'project' && (
              <Card>
                <CardHeader>
                  <CardTitle>Rôles recherchés</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {projectRoles.map(role => (
                      <div key={role.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold">{role.title}</h3>
                          <Badge 
                            variant={role.status === 'available' ? 'success' : 'secondary'}
                          >
                            {role.status === 'available' ? 'Disponible' : 'Occupé'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                        <div className="mb-3">
                          <h4 className="text-sm font-medium mb-1">Exigences :</h4>
                          <ul className="text-sm text-muted-foreground">
                            {role.requirements.map((req, index) => (
                              <li key={index} className="flex items-center gap-1">
                                <span className="w-1 h-1 bg-muted-foreground rounded-full"></span>
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge variant={getCompensationVariant(role.compensation)}>
                            {getCompensationLabel(role.compensation)}
                          </Badge>
                          {role.status === 'available' && (
                            <Button size="sm">
                              Candidater
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Skills and Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Compétences et tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Compétences recherchées :</h4>
                    <div className="flex flex-wrap gap-2">
                      {announcement.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Tags :</h4>
                    <div className="flex flex-wrap gap-2">
                      {announcement.tags.map((tag, index) => (
                        <Badge key={index} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Publié par
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{user.name}</h3>
                      {user.isVerified && (
                        <Badge variant="success" className="text-xs">
                          Vérifié
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {user.rating} ({user.reviewCount} avis)
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{user.bio}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="h-3 w-3" />
                  {user.location}
                </div>
                <div className="flex gap-2">
                  {user.socialLinks.instagram && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={user.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  )}
                  {user.socialLinks.portfolio && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={user.socialLinks.portfolio} target="_blank" rel="noopener noreferrer">
                        Portfolio
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Compensation */}
            <Card>
              <CardHeader>
                <CardTitle>Rémunération</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Type :</span>
                    <Badge variant={getCompensationVariant(announcement.compensation)}>
                      {getCompensationLabel(announcement.compensation)}
                    </Badge>
                  </div>
                  {announcement.compensationDetails && (
                    <div>
                      <span className="text-sm text-muted-foreground">
                        {announcement.compensationDetails}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistiques</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Vues :</span>
                    <span className="font-medium">{announcement.viewCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">J'aime :</span>
                    <span className="font-medium">{announcement.likeCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Candidatures :</span>
                    <span className="font-medium">{announcement.applicationCount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button onClick={handleApply} className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    Candidater
                  </Button>
                  <Button variant="outline" onClick={handleMessage} className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contacter
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementDetail;
