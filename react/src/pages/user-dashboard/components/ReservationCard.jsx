import React from 'react';

import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReservationCard = ({ reservation, onCancelRequest, onViewDetails }) => {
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

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed':
                return 'text-success bg-success/10 border-success/20';
            case 'pending':
                return 'text-warning bg-warning/10 border-warning/20';
            case 'cancelled':
                return 'text-error bg-error/10 border-error/20';
            default:
                return 'text-muted-foreground bg-muted border-border';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'confirmed':
                return 'Confirmé';
            case 'pending':
                return 'En attente';
            case 'cancelled':
                return 'Annulé';
            default:
                return 'Inconnu';
        }
    };

    const getDaysUntilTrip = (startDate) => {
        const today = new Date();
        const tripDate = new Date(startDate);
        const diffTime = tripDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const daysUntil = getDaysUntilTrip(reservation?.startDate);

    return (
        <div className="bg-card border border-border rounded-lg shadow-warm overflow-hidden animate-smooth hover:shadow-warm-md">
            {/* Image Section */}
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={reservation?.image}
                    alt={reservation?.imageAlt}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-caption font-medium border ${getStatusColor(reservation?.status)}`}>
            {getStatusText(reservation?.status)}
          </span>
                </div>
                {daysUntil > 0 && daysUntil <= 30 && reservation?.status === 'confirmed' && (
                    <div className="absolute bottom-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-caption font-medium">
                        Dans {daysUntil} jour{daysUntil > 1 ? 's' : ''}
                    </div>
                )}
            </div>
            {/* Content Section */}
            <div className="p-4 space-y-4">
                {/* Trip Info */}
                <div>
                    <h3 className="font-heading font-semibold text-lg text-card-foreground mb-1">
                        {reservation?.tripTitle}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-sm font-caption">
                        <Icon name="MapPin" size={14} className="mr-1" />
                        <span>{reservation?.destination}</span>
                    </div>
                </div>

                {/* Booking Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span className="text-muted-foreground font-caption">Référence:</span>
                        <p className="font-mono font-medium text-card-foreground">{reservation?.bookingReference}</p>
                    </div>
                    <div>
                        <span className="text-muted-foreground font-caption">Voyageurs:</span>
                        <p className="font-body font-medium text-card-foreground">{reservation?.guests} personne{reservation?.guests > 1 ? 's' : ''}</p>
                    </div>
                    <div>
                        <span className="text-muted-foreground font-caption">Dates:</span>
                        <p className="font-body font-medium text-card-foreground">
                            {formatDate(reservation?.startDate)} - {formatDate(reservation?.endDate)}
                        </p>
                    </div>
                    <div>
                        <span className="text-muted-foreground font-caption">Prix total:</span>
                        <p className="font-mono font-semibold text-primary">{formatPrice(reservation?.totalPrice)}</p>
                    </div>
                </div>

                {/* Payment Status */}
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2">
                        <Icon
                            name={reservation?.paymentStatus === 'paid' ? 'CheckCircle' : 'Clock'}
                            size={16}
                            className={reservation?.paymentStatus === 'paid' ? 'text-success' : 'text-warning'}
                        />
                        <span className="text-sm font-caption">
              Paiement: {reservation?.paymentStatus === 'paid' ? 'Payé' : 'En attente'}
            </span>
                    </div>
                    <span className="text-xs text-muted-foreground font-caption">
            {reservation?.paymentMethod}
          </span>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                        variant="default"
                        size="sm"
                        onClick={() => onViewDetails(reservation)}
                        iconName="Eye"
                        iconPosition="left"
                        iconSize={14}
                        className="flex-1"
                    >
                        Voir détails
                    </Button>
                    {reservation?.status === 'confirmed' && daysUntil > 7 && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onCancelRequest(reservation)}
                            iconName="X"
                            iconPosition="left"
                            iconSize={14}
                            className="flex-1"
                        >
                            Demander annulation
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReservationCard;
