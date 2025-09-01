import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  User, 
  Settings, 
  Bell, 
  Shield, 
  CreditCard, 
  MessageCircle, 
  Heart, 
  FileText,
  Star,
  MapPin,
  Mail,
  Phone,
  LogOut,
  Edit,
  Camera
} from 'lucide-react';

const Profile: React.FC = () => {
  const { user, signOut } = useAuth();



  // Mock data pour le profil
  const profile = {
    name: user?.user_metadata?.full_name || 'Utilisateur O-Lync',
    email: user?.email || 'user@example.com',
    avatar: user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    bio: user ? 'Créateur de contenu passionné par la vidéo et la photographie. Toujours à la recherche de nouvelles collaborations créatives.' : 'Connectez-vous pour personnaliser votre profil et accéder à toutes les fonctionnalités.',
    location: 'Paris, France',
    rating: 4.8,
    reviewCount: 23,
    isVerified: user ? true : false,
    hourlyRate: 50,
    stats: {
      announcements: user ? 12 : 0,
      collaborations: user ? 8 : 0,
      favorites: user ? 45 : 0,
      applications: user ? 15 : 0
    }
  };

  const menuItems = [
    {
      icon: User,
      title: 'Informations personnelles',
      description: 'Nom, email, téléphone, genre',
      path: '/profile/personal'
    },
    {
      icon: Settings,
      title: 'Paramètres du compte',
      description: 'Préférences et configuration',
      path: '/profile/settings'
    },
    {
      icon: Shield,
      title: 'Connexion et sécurité',
      description: 'Mot de passe, double authentification',
      path: '/profile/security'
    },
    {
      icon: CreditCard,
      title: 'Modes de paiement',
      description: 'Cartes, comptes bancaires',
      path: '/profile/payment'
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Préférences de réception',
      path: '/profile/notifications'
    },
    {
      icon: MessageCircle,
      title: 'Messagerie',
      description: 'Blocage, statut en ligne',
      path: '/profile/messaging'
    }
  ];

  const quickActions = [
    {
      icon: FileText,
      title: 'Mes annonces',
      count: profile.stats.announcements,
      path: '/profile/announcements'
    },
    {
      icon: Heart,
      title: 'Mes favoris',
      count: profile.stats.favorites,
      path: '/profile/favorites'
    },
    {
      icon: MessageCircle,
      title: 'Mes candidatures',
      count: profile.stats.applications,
      path: '/profile/applications'
    },
    {
      icon: Star,
      title: 'Mes collaborations',
      count: profile.stats.collaborations,
      path: '/profile/collaborations'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Profil</h1>
              <p className="text-muted-foreground">
                Gérez votre compte et vos préférences
              </p>
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <button className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-1 hover:bg-primary/90 transition-colors">
                  <Camera className="h-3 w-3" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold">{profile.name}</h2>
                  {profile.isVerified && (
                    <Badge variant="success" className="text-xs">
                      Vérifié
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{profile.rating}</span>
                  <span>({profile.reviewCount} avis)</span>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {profile.email}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {profile.bio}
                </p>

                <div className="flex items-center gap-2">
                  {user ? (
                    <>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Modifier
                      </Button>
                      <Button size="sm" variant="outline" onClick={signOut}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Déconnexion
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button size="sm" variant="outline" asChild>
                        <Link to="/login">
                          <Edit className="h-4 w-4 mr-2" />
                          Se connecter
                        </Link>
                      </Button>
                      <Button size="sm" asChild>
                        <Link to="/register">
                          S'inscrire
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Actions rapides</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Card key={action.title} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <h4 className="font-medium text-sm mb-1">{action.title}</h4>
                    <p className="text-2xl font-bold text-primary">{action.count}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Menu Items */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Paramètres</h3>
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
