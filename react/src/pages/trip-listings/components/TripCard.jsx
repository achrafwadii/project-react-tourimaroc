import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TripCard = ({ trip, onQuickBook }) => {
    const navigate = useNavigate();

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fr-MA', {
            style: 'currency',
            currency: 'MAD',
            minimumFractionDigits: 0
        })?.format(price);
    };

    const formatDate = (dateString) => {
        return new Date(dateString)?.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'easy': return 'text-success bg-success/10';
            case 'moderate': return 'text-warning bg-warning/10';
            case 'challenging': return 'text-error bg-error/10';
            default: return 'text-muted-foreground bg-muted';
        }
    };

    const getDifficultyLabel = (difficulty) => {
        switch (difficulty) {
            case 'easy': return 'Facile';
            case 'moderate': return 'Modéré';
            case 'challenging': return 'Difficile';
            default: return 'Non spécifié';
        }
    };

    const handleViewDetails = () => {
        navigate(`/trip-details?id=${trip?.id}`);
    };

    const handleQuickBook = (e) => {
        e?.stopPropagation();
        if (onQuickBook) {
            onQuickBook(trip);
        }
    };

    return (
        <div className="bg-card rounded-lg border border-border shadow-warm hover:shadow-warm-md animate-smooth overflow-hidden group">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={trip?.image}
                    alt={trip?.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 animate-smooth-slow"
                />

                {/* Overlay badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {trip?.featured && (
                        <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-caption font-medium rounded-md">
              Recommandé
            </span>
                    )}
                    {trip?.discount && (
                        <span className="px-2 py-1 bg-error text-error-foreground text-xs font-caption font-medium rounded-md">
              -{trip?.discount}%
            </span>
                    )}
                </div>

                {/* Quick actions */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 animate-smooth">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="bg-background/80 backdrop-blur-sm hover:bg-background"
                        iconName="Heart"
                        iconSize={16}
                    />
                </div>

                {/* Price overlay */}
                <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm rounded-md px-2 py-1">
          <span className="text-sm font-mono font-semibold text-primary">
            {formatPrice(trip?.price)}
          </span>
                    <span className="text-xs text-muted-foreground ml-1">
            /pers
          </span>
                </div>
            </div>
            {/* Content */}
            <div className="p-4">
                {/* Header */}
                <div className="mb-3">
                    <div className="flex items-start justify-between mb-2">
                        <h3 className="font-heading font-semibold text-card-foreground text-lg leading-tight line-clamp-2">
                            {trip?.title}
                        </h3>
                        <div className="flex items-center ml-2 flex-shrink-0">
                            <Icon name="Star" size={14} className="text-warning fill-current" />
                            <span className="text-sm font-caption text-muted-foreground ml-1">
                {trip?.rating}
              </span>
                        </div>
                    </div>

                    <div className="flex items-center text-sm text-muted-foreground">
                        <Icon name="MapPin" size={14} className="mr-1" />
                        <span className="font-caption">{trip?.destination}</span>
                    </div>
                </div>

                {/* Trip details */}
                <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <Icon name="Calendar" size={14} className="mr-1" />
                            <span className="font-caption">Durée</span>
                        </div>
                        <span className="font-body font-medium text-card-foreground">
              {trip?.duration} jours
            </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <Icon name="Clock" size={14} className="mr-1" />
                            <span className="font-caption">Départ</span>
                        </div>
                        <span className="font-body font-medium text-card-foreground">
              {formatDate(trip?.startDate)}
            </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <Icon name="Users" size={14} className="mr-1" />
                            <span className="font-caption">Groupe</span>
                        </div>
                        <span className="font-body font-medium text-card-foreground">
              {trip?.maxParticipants} max
            </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <Icon name="TrendingUp" size={14} className="mr-1" />
                            <span className="font-caption">Niveau</span>
                        </div>
                        <span className={`px-2 py-1 rounded-md text-xs font-caption font-medium ${getDifficultyColor(trip?.difficulty)}`}>
              {getDifficultyLabel(trip?.difficulty)}
            </span>
                    </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground font-caption line-clamp-2 mb-4">
                    {trip?.description}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleViewDetails}
                        className="flex-1"
                        iconName="Eye"
                        iconPosition="left"
                        iconSize={14}
                    >
                        Voir détails
                    </Button>
                    <Button
                        variant="default"
                        size="sm"
                        onClick={handleQuickBook}
                        className="flex-1"
                        iconName="Calendar"
                        iconPosition="left"
                        iconSize={14}
                    >
                        Réserver
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default TripCard;
