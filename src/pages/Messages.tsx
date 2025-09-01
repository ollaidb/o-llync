import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MessageCircle, User, Clock } from 'lucide-react';

const Messages: React.FC = () => {
  const { user } = useAuth();



  // Mock data pour les conversations
  const conversations = [
    {
      id: '1',
      user: {
        name: 'Marie Dubois',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        isOnline: true
      },
      lastMessage: 'Salut ! Je suis intéressée par votre projet...',
      timestamp: 'Il y a 5 min',
      unreadCount: 2,
      announcement: 'Court-métrage - Équipe complète recherchée'
    },
    {
      id: '2',
      user: {
        name: 'Thomas Martin',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        isOnline: false
      },
      lastMessage: 'Parfait, on se voit demain à 14h !',
      timestamp: 'Il y a 1h',
      unreadCount: 0,
      announcement: 'Photographe pour shooting mode'
    },
    {
      id: '3',
      user: {
        name: 'Sophie Bernard',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        isOnline: true
      },
      lastMessage: 'Merci pour votre candidature !',
      timestamp: 'Il y a 2h',
      unreadCount: 1,
      announcement: 'Vidéaste pour événement corporate'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Messages</h1>
              <p className="text-muted-foreground">
                Vos conversations et échanges
              </p>
            </div>
          </div>
        </div>

        {/* Conversations */}
        <div className="space-y-4">
          {conversations.map((conversation) => (
            <Card key={conversation.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <img
                      src={conversation.user.avatar}
                      alt={conversation.user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {conversation.user.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-background"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-sm truncate">
                        {conversation.user.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {conversation.timestamp}
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-2 truncate">
                      {conversation.announcement}
                    </p>
                    
                    <p className="text-sm text-foreground truncate">
                      {conversation.lastMessage}
                    </p>
                  </div>

                  {/* Unread count */}
                  {conversation.unreadCount > 0 && (
                    <div className="flex-shrink-0">
                      <div className="bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                        {conversation.unreadCount}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty state */}
        {conversations.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune conversation</h3>
              <p className="text-muted-foreground mb-4">
                Commencez à échanger avec d'autres créateurs en répondant aux annonces
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Messages;
