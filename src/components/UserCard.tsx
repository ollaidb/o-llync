import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/Card';
import { Button } from './ui/Button';
import { User, MapPin, Building, MessageCircle, UserPlus, Heart } from 'lucide-react';
import { User as UserType } from '../types';

interface UserCardProps {
  user: UserType;
  onConnect?: (userId: string) => void;
  onMessage?: (userId: string) => void;
  onLike?: (userId: string) => void;
  showActions?: boolean;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onConnect,
  onMessage,
  onLike,
  showActions = true
}) => {
  const handleConnect = () => {
    onConnect?.(user.id);
  };

  const handleMessage = () => {
    onMessage?.(user.id);
  };

  const handleLike = () => {
    onLike?.(user.id);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-4">
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          <div className="relative">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-16 w-16 rounded-full object-cover"
                />
              ) : (
                <User className="h-8 w-8 text-primary-foreground" />
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-background"></div>
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{user.name}</h3>
            {user.profession && (
              <p className="text-sm text-muted-foreground flex items-center">
                <Building className="h-3 w-3 mr-1" />
                {user.profession}
                {user.company && ` chez ${user.company}`}
              </p>
            )}
            {user.location && (
              <p className="text-sm text-muted-foreground flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                {user.location}
              </p>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        {/* Bio */}
        {user.bio && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {user.bio}
          </p>
        )}

        {/* Skills */}
        {user.skills.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Compétences</h4>
            <div className="flex flex-wrap gap-1">
              {user.skills.slice(0, 5).map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
              {user.skills.length > 5 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-muted text-muted-foreground">
                  +{user.skills.length - 5}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Interests */}
        {user.interests.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Centres d'intérêt</h4>
            <div className="flex flex-wrap gap-1">
              {user.interests.slice(0, 3).map((interest, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-accent text-accent-foreground"
                >
                  {interest}
                </span>
              ))}
              {user.interests.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-muted text-muted-foreground">
                  +{user.interests.length - 3}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>

      {showActions && (
        <CardFooter className="pt-0">
          <div className="flex w-full space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className="flex-1"
            >
              <Heart className="h-4 w-4 mr-2" />
              J'aime
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMessage}
              className="flex-1"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Message
            </Button>
            <Button
              size="sm"
              onClick={handleConnect}
              className="flex-1"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Connecter
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default UserCard;
