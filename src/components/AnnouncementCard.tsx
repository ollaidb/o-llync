import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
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
  User
} from 'lucide-react';
import { Announcement, CompensationType } from '../types';

interface AnnouncementCardProps {
  announcement: Announcement;
  onLike?: (announcementId: string) => void;
  onSave?: (announcementId: string) => void;
  onShare?: (announcementId: string) => void;
  onApply?: (announcementId: string) => void;
  onMessage?: (announcementId: string) => void;
  showActions?: boolean;
}

const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
  announcement,
  onLike,
  onSave,
  onShare,
  onApply,
  onMessage,
  showActions = true
}) => {
  const handleLike = () => {
    onLike?.(announcement.id);
  };

  const handleSave = () => {
    onSave?.(announcement.id);
  };

  const handleShare = () => {
    onShare?.(announcement.id);
  };

  const handleApply = () => {
    onApply?.(announcement.id);
  };

  const handleMessage = () => {
    onMessage?.(announcement.id);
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
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Header with image */}
      {announcement.mediaUrls.length > 0 && (
        <div className="relative h-48 bg-muted">
          <img
            src={announcement.mediaUrls[0]}
            alt={announcement.title}
            className="w-full h-full object-cover"
          />
          {announcement.isUrgent && (
            <div className="absolute top-2 left-2">
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                Urgent
              </Badge>
            </div>
          )}
          <div className="absolute top-2 right-2 flex gap-1">
            <Badge variant="secondary" className="text-xs">
              {announcement.type === 'project' ? 'Projet' : 'Annonce'}
            </Badge>
          </div>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg line-clamp-2 mb-2">
              {announcement.title}
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={getCompensationVariant(announcement.compensation)}>
                {getCompensationLabel(announcement.compensation)}
              </Badge>
              {announcement.compensationDetails && (
                <span className="text-sm text-muted-foreground">
                  {announcement.compensationDetails}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        {/* Description */}
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {announcement.description}
        </p>

        {/* Location and Date */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {announcement.location}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {formatDate(announcement.date)}
          </div>
        </div>

        {/* Skills */}
        {announcement.skills.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {announcement.skills.slice(0, 3).map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {announcement.skills.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{announcement.skills.length - 3}
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {announcement.viewCount}
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              {announcement.likeCount}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {announcement.applicationCount}
            </div>
          </div>
          <div className="text-xs">
            {formatDate(announcement.createdAt)}
          </div>
        </div>
      </CardContent>

      {showActions && (
        <CardFooter className="pt-0">
          <div className="flex w-full gap-2">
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
              onClick={handleSave}
              className="flex-1"
            >
              <Bookmark className="h-4 w-4 mr-2" />
              Sauvegarder
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="flex-1"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Partager
            </Button>
          </div>
          <div className="flex w-full gap-2 mt-2">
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
              onClick={handleApply}
              className="flex-1"
            >
              <User className="h-4 w-4 mr-2" />
              Candidater
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default AnnouncementCard;
