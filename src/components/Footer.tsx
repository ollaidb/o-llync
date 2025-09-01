import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Footer: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const navigationItems = [
    {
      path: '/',
      icon: Home,
      label: 'Accueil',
      active: location.pathname === '/'
    },
    {
      path: '/search',
      icon: Search,
      label: 'Rechercher',
      active: location.pathname === '/search'
    },
    {
      path: '/publish',
      icon: Plus,
      label: 'Publier',
      active: location.pathname === '/publish'
    },
    {
      path: '/messages',
      icon: MessageCircle,
      label: 'Messages',
      active: location.pathname === '/messages'
    },
    {
      path: '/profile',
      icon: User,
      label: 'Profil',
      active: location.pathname === '/profile'
    }
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 md:hidden">
      <nav className="flex items-center justify-around py-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors ${
                item.active
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`h-5 w-5 mb-1 ${item.active ? 'text-primary' : ''}`} />
              <span className={`text-xs font-medium ${item.active ? 'text-primary' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
};

export default Footer;
