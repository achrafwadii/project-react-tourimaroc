import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../AppIcon';
import Button from './Button';

const BookingConfirmationModal = ({
                                      isOpen,
                                      onClose,
                                      bookingData = {},
                                      onPrint,
                                      onEmailConfirmation
                                  }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handlePrint = () => {
        if (onPrint) {
            onPrint(bookingData);
        } else {
            window.print();
        }
    };

    const handleEmailConfirmation = () => {
        if (onEmailConfirmation) {
            onEmailConfirmation(bookingData);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString)?.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatPrice = (price) => {
        if (!price) return '0';
        return new Intl.NumberFormat('fr-MA', {
            style: 'currency',
            currency: 'MAD'
        })?.format(price);
    };

    if (!isOpen) return null;

    const {
        bookingReference = 'TM-' + Date.now(),
        tripTitle = 'Voyage au Maroc',
        destination = 'Marrakech',
        startDate,
        endDate,
        duration = '7 jours',
        guests = 2,
        totalPrice = 0,
        customerName = 'Client',
        customerEmail = '',
        paymentMethod = 'Carte bancaire',
        bookingDate = new Date()?.toISOString()
    } = bookingData;

    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-background/80 backdrop-blur-sm animate-smooth"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-2xl bg-card rounded-lg shadow-warm-lg border border-border animate-smooth-slow max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center">
                            <Icon name="Check" size={20} color="white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-heading font-semibold text-card-foreground">
                                Réservation confirmée !
                            </h2>
                            <p className="text-sm text-muted-foreground font-caption">
                                Référence: {bookingReference}
                            </p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        iconName="X"
                        iconSize={20}
                    />
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Success Message */}
                    <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                            <Icon name="CheckCircle" size={20} className="text-success mt-0.5" />
                            <div>
                                <h3 className="font-body font-medium text-success">
                                    Votre réservation a été confirmée avec succès
                                </h3>
                                <p className="text-sm text-success/80 mt-1 font-caption">
                                    Un email de confirmation a été envoyé à {customerEmail}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Trip Details */}
                    <div className="bg-muted rounded-lg p-4">
                        <h3 className="font-heading font-semibold text-card-foreground mb-4">
                            Détails du voyage
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Destination</label>
                                    <p className="font-body font-medium text-card-foreground">{tripTitle}</p>
                                    <p className="text-sm text-muted-foreground">{destination}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Dates</label>
                                    <p className="font-body text-card-foreground">
                                        Du {formatDate(startDate)} au {formatDate(endDate)}
                                    </p>
                                    <p className="text-sm text-muted-foreground">{duration}</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Voyageurs</label>
                                    <p className="font-body font-medium text-card-foreground">
                                        {guests} {guests > 1 ? 'personnes' : 'personne'}
                                    </p>
                                </div>
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Prix total</label>
                                    <p className="font-mono text-lg font-semibold text-primary">
                                        {formatPrice(totalPrice)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Customer & Payment Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-muted rounded-lg p-4">
                            <h3 className="font-heading font-semibold text-card-foreground mb-3">
                                Informations client
                            </h3>
                            <div className="space-y-2">
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Nom</label>
                                    <p className="font-body text-card-foreground">{customerName}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Email</label>
                                    <p className="font-body text-card-foreground">{customerEmail}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-muted rounded-lg p-4">
                            <h3 className="font-heading font-semibold text-card-foreground mb-3">
                                Paiement
                            </h3>
                            <div className="space-y-2">
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Méthode</label>
                                    <p className="font-body text-card-foreground">{paymentMethod}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-caption text-muted-foreground">Date</label>
                                    <p className="font-body text-card-foreground">{formatDate(bookingDate)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Next Steps */}
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                        <h3 className="font-heading font-semibold text-card-foreground mb-3 flex items-center">
                            <Icon name="Info" size={16} className="mr-2 text-accent" />
                            Prochaines étapes
                        </h3>
                        <ul className="space-y-2 text-sm font-caption text-card-foreground">
                            <li className="flex items-start">
                                <Icon name="Circle" size={12} className="mr-2 mt-1 text-accent" />
                                Vous recevrez un email avec tous les détails de votre voyage
                            </li>
                            <li className="flex items-start">
                                <Icon name="Circle" size={12} className="mr-2 mt-1 text-accent" />
                                Notre équipe vous contactera 48h avant le départ
                            </li>
                            <li className="flex items-start">
                                <Icon name="Circle" size={12} className="mr-2 mt-1 text-accent" />
                                Consultez votre tableau de bord pour suivre votre réservation
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-border">
                    <Button
                        variant="outline"
                        onClick={handlePrint}
                        iconName="Printer"
                        iconPosition="left"
                        iconSize={16}
                        className="flex-1"
                    >
                        Imprimer
                    </Button>
                    <Button
                        variant="outline"
                        onClick={handleEmailConfirmation}
                        iconName="Mail"
                        iconPosition="left"
                        iconSize={16}
                        className="flex-1"
                    >
                        Renvoyer l'email
                    </Button>
                    <Button
                        variant="default"
                        onClick={onClose}
                        className="flex-1"
                    >
                        Fermer
                    </Button>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default BookingConfirmationModal;
