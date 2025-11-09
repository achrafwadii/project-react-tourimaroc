import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HistoryCard = ({ trip, onDownloadReceipt, onWriteReview }) => {
    const formatDate = (dateString) => {
        return new Date(dateString)?.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fr-MA', {
            style: 'currency',
            currency: 'MAD'
        })?.format(price);
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Icon
                key={index}
                name="Star"
                size={14}
                className={index < rating ? 'text-warning fill-current' : 'text-muted-foreground'}
            />
        ));
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-warm overflow-hidden animate-smooth hover:shadow-warm-md">
            <div className="flex flex-col sm:flex-row">
                {/* Image Section */}
                <div className="relative w-full sm:w-48 h-32 sm:h-auto overflow-hidden">
                    <Image
                        src={trip?.image}
                        alt={trip?.imageAlt}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-card/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-caption">
                        Terminé
                    </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 p-4 space-y-3">
                    {/* Trip Info */}
                    <div>
                        <h3 className="font-heading font-semibold text-lg text-card-foreground mb-1">
                            {trip?.tripTitle}
                        </h3>
                        <div className="flex items-center text-muted-foreground text-sm font-caption">
                            <Icon name="MapPin" size={14} className="mr-1" />
                            <span>{trip?.destination}</span>
                            <span className="mx-2">•</span>
                            <Icon name="Calendar" size={14} className="mr-1" />
                            <span>{formatDate(trip?.startDate)} - {formatDate(trip?.endDate)}</span>
                        </div>
                    </div>

                    {/* Trip Details */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                        <div>
                            <span className="text-muted-foreground font-caption">Référence:</span>
                            <p className="font-mono font-medium text-card-foreground">{trip?.bookingReference}</p>
                        </div>
                        <div>
                            <span className="text-muted-foreground font-caption">Voyageurs:</span>
                            <p className="font-body font-medium text-card-foreground">{trip?.guests} personne{trip?.guests > 1 ? 's' : ''}</p>
                        </div>
                        <div>
                            <span className="text-muted-foreground font-caption">Prix payé:</span>
                            <p className="font-mono font-semibold text-card-foreground">{formatPrice(trip?.totalPrice)}</p>
                        </div>
                    </div>

                    {/* Review Section */}
                    {trip?.userReview ? (
                        <div className="bg-muted p-3 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-caption text-muted-foreground">Votre avis:</span>
                                <div className="flex items-center space-x-1">
                                    {renderStars(trip?.userReview?.rating)}
                                </div>
                            </div>
                            <p className="text-sm text-card-foreground font-body italic">
                                "{trip?.userReview?.comment}"
                            </p>
                        </div>
                    ) : (
                        <div className="bg-accent/10 border border-accent/20 p-3 rounded-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-body text-card-foreground">
                                        Partagez votre expérience
                                    </p>
                                    <p className="text-xs text-muted-foreground font-caption">
                                        Aidez d'autres voyageurs avec votre avis
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => onWriteReview(trip)}
                                    iconName="Star"
                                    iconPosition="left"
                                    iconSize={14}
                                >
                                    Noter
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onDownloadReceipt(trip)}
                            iconName="Download"
                            iconPosition="left"
                            iconSize={14}
                            className="flex-1"
                        >
                            Télécharger reçu
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            iconName="RotateCcw"
                            iconPosition="left"
                            iconSize={14}
                            className="flex-1"
                        >
                            Réserver à nouveau
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HistoryCard;
