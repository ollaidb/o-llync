import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  Camera, 
  Video, 
  Edit, 
  Users, 
  Search, 
  Sparkles, 
  Shield, 
  Globe,
  ArrowRight,
  Star,
  Heart,
  MapPin,
  Calendar,
  Plus
} from 'lucide-react';

const Home: React.FC = () => {
  const categories = [
    {
      icon: <Camera className="h-6 w-6" />,
      title: "Création",
      description: "Photo, vidéo, montage, effets spéciaux",
      subcategories: ["Photo", "Vidéo", "Montage", "VFX"],
      color: "primary"
    },
    {
      icon: <Edit className="h-6 w-6" />,
      title: "Service",
      description: "Édition, copyright, script, conseil",
      subcategories: ["Éditer", "Copyright", "Script", "Conseil"],
      color: "secondary"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Figurant",
      description: "Modèle, personnage, acteur, mannequin",
      subcategories: ["Modèle", "Personnage", "Acteur", "Mannequin"],
      color: "success"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Projet",
      description: "Collaboration, association, équipe complète",
      subcategories: ["Collaboration", "Association", "Équipe"],
      color: "warning"
    }
  ];

  const features = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Recherche intelligente",
      description: "Trouvez des talents et des opportunités avec notre moteur de recherche avancé et nos filtres adaptés."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Mise en relation directe",
      description: "Connectez-vous directement avec des créateurs, influenceurs et professionnels du secteur."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Sécurité garantie",
      description: "Profils vérifiés, système de notation et protection de vos données personnelles."
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Communauté créative",
      description: "Rejoignez une communauté de créateurs passionnés et développez votre réseau professionnel."
    }
  ];

  const stats = [
    { number: "25K+", label: "Créateurs actifs" },
    { number: "50K+", label: "Annonces publiées" },
    { number: "98%", label: "Satisfaction client" },
    { number: "24/7", label: "Support disponible" }
  ];

  const recentAnnouncements = [
    {
      id: '1',
      title: "Recherche photographe pour shooting mode",
      category: "Création",
      location: "Paris, France",
      compensation: "Payé",
      isUrgent: true,
      date: "2024-01-25"
    },
    {
      id: '2',
      title: "Éditeur vidéo pour vlog YouTube",
      category: "Service",
      location: "Lyon, France",
      compensation: "Collaboration",
      isUrgent: false,
      date: "2024-01-24"
    },
    {
      id: '3',
      title: "Figurant pour court-métrage",
      category: "Figurant",
      location: "Marseille, France",
      compensation: "Bénévole",
      isUrgent: true,
      date: "2024-01-23"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center mr-4">
                <span className="text-primary-foreground font-bold text-2xl">O</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                O-Lync
              </h1>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              La plateforme de mise en relation pour créateurs de contenu
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transformez vos idées en collaborations concrètes. Trouvez des talents, 
              partagez vos compétences et créez ensemble du contenu exceptionnel.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="text-lg px-8 py-3">
                Commencer gratuitement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="secondary" size="lg" className="text-lg px-8 py-3">
                Voir les annonces
              </Button>
            </div>

            {/* Quick Categories */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex-col gap-2 hover:shadow-md transition-shadow"
                >
                  {category.icon}
                  <span className="text-sm font-medium">{category.title}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 opacity-10">
          <Sparkles className="h-20 w-20 text-primary" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-10">
          <Heart className="h-20 w-20 text-accent" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trouvez ce que vous cherchez
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Naviguez facilement entre nos catégories pour trouver 
              les opportunités qui correspondent à vos besoins.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className={`mx-auto mb-4 h-12 w-12 rounded-lg flex items-center justify-center ${
                    category.color === 'primary' ? 'bg-primary/10 text-primary' :
                    category.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                    category.color === 'success' ? 'bg-success/10 text-success' :
                    category.color === 'warning' ? 'bg-warning/10 text-warning' :
                    'bg-primary/10 text-primary'
                  }`}>
                    {category.icon}
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {category.subcategories.map((sub, subIndex) => (
                      <Badge key={subIndex} variant="secondary" className="text-xs">
                        {sub}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Announcements */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Annonces récentes
            </h2>
            <p className="text-xl text-muted-foreground">
              Découvrez les dernières opportunités publiées
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {recentAnnouncements.map((announcement, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="primary" className="text-xs">
                      {announcement.category}
                    </Badge>
                    {announcement.isUrgent && (
                      <Badge variant="destructive" className="text-xs">
                        Urgent
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold mb-2 line-clamp-2">
                    {announcement.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {announcement.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {announcement.date}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {announcement.compensation}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      Voir plus
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/discover">
                Voir toutes les annonces
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pourquoi choisir O-Lync ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Notre plateforme est conçue spécifiquement pour les créateurs de contenu
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à créer ensemble ?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Rejoignez notre communauté de créateurs et transformez vos idées en réalité
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-3" asChild>
                <Link to="/publish">
                  <Plus className="mr-2 h-5 w-5" />
                  Publier une annonce
                </Link>
              </Button>
              <Button variant="secondary" size="lg" className="text-lg px-8 py-3" asChild>
                <Link to="/discover">
                  Explorer les opportunités
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
