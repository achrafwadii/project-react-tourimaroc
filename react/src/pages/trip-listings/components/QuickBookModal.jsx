import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const QuickBookModal = ({
                            isOpen,
                            onClose,
                            trip = null,
                            onBookingComplete
                        }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        participants: 1,
        selectedDate: '',
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        specialRequests: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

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

    const participantOptions = Array.from({ length: 10 }, (_, i) => ({
        value: (i + 1)?.toString(),
        label: `${i + 1} personne${i > 0 ? 's' : ''}`
    }));

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fr-MA', {
            style: 'currency',
            currency: 'MAD',
            minimumFractionDigits: 0
        })?.format(price);
    };

    const calculateTotal = () => {
        if (!trip) return 0;
        return trip?.price * parseInt(formData?.participants);
    };

    const handleInputChange = (e) => {
        const { name, value } = e?.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors?.[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors?.[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData?.selectedDate) {
            newErrors.selectedDate = 'Veuillez sélectionner une date';
        }

        if (!formData?.customerName?.trim()) {
            newErrors.customerName = 'Le nom est requis';
        }

        if (!formData?.customerEmail?.trim()) {
            newErrors.customerEmail = 'L\'email est requis';
        } else if (!/\S+@\S+\.\S+/?.test(formData?.customerEmail)) {
            newErrors.customerEmail = 'Format d\'email invalide';
        }

        if (!formData?.customerPhone?.trim()) {
            newErrors.customerPhone = 'Le téléphone est requis';
        }

        setErrors(newErrors);
        return Object.keys(newErrors)?.length === 0;
    };

    const handleSubmit = async (e) => {
        e?.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        try {
            // Simulate booking process
            await new Promise(resolve => setTimeout(resolve, 2000));

            const bookingData = {
                tripId: trip?.id,
                tripTitle: trip?.title,
                destination: trip?.destination,
                startDate: formData?.selectedDate,
                duration: trip?.duration,
                guests: parseInt(formData?.participants),
                totalPrice: calculateTotal(),
                customerName: formData?.customerName,
                customerEmail: formData?.customerEmail,
                customerPhone: formData?.customerPhone,
                specialRequests: formData?.specialRequests,
                bookingReference: 'TM-' + Date.now()
            };

            if (onBookingComplete) {
                onBookingComplete(bookingData);
            }

            onClose();
        } catch (error) {
            setErrors({ submit: 'Une erreur est survenue lors de la réservation' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleViewFullDetails = () => {
        onClose();
        navigate(`/trip-details?id=${trip?.id}`);
    };

    if (!isOpen || !trip) return null;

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
                    <div>
                        <h2 className="text-xl font-heading font-semibold text-card-foreground">
                            Réservation rapide
                        </h2>
                        <p className="text-sm text-muted-foreground font-caption mt-1">
                            {trip?.title}
                        </p>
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
                <div className="p-6">
                    {/* Trip Summary */}
                    <div className="bg-muted rounded-lg p-4 mb-6">
                        <div className="flex items-start space-x-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Icon name="MapPin" size={24} className="text-primary" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-heading font-semibold text-card-foreground">
                                    {trip?.title}
                                </h3>
                                <p className="text-sm text-muted-foreground font-caption">
                                    {trip?.destination} • {trip?.duration} jours
                                </p>
                                <div className="flex items-center mt-2 space-x-4 text-sm">
                  <span className="font-mono font-semibold text-primary">
                    {formatPrice(trip?.price)} /pers
                  </span>
                                    <Button
                                        variant="link"
                                        size="sm"
                                        onClick={handleViewFullDetails}
                                        iconName="ExternalLink"
                                        iconPosition="right"
                                        iconSize={14}
                                    >
                                        Voir détails complets
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Participants and Date */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Select
                                label="Nombre de participants"
                                options={participantOptions}
                                value={formData?.participants?.toString()}
                                onChange={(value) => handleSelectChange('participants', value)}
                                error={errors?.participants}
                                required
                            />
                            <Input
                                label="Date de départ souhaitée"
                                type="date"
                                name="selectedDate"
                                value={formData?.selectedDate}
                                onChange={handleInputChange}
                                error={errors?.selectedDate}
                                required
                                min={new Date()?.toISOString()?.split('T')?.[0]}
                            />
                        </div>

                        {/* Customer Information */}
                        <div className="space-y-4">
                            <h4 className="font-heading font-medium text-card-foreground">
                                Informations de contact
                            </h4>

                            <Input
                                label="Nom complet"
                                type="text"
                                name="customerName"
                                value={formData?.customerName}
                                onChange={handleInputChange}
                                error={errors?.customerName}
                                required
                                placeholder="Votre nom complet"
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Email"
                                    type="email"
                                    name="customerEmail"
                                    value={formData?.customerEmail}
                                    onChange={handleInputChange}
                                    error={errors?.customerEmail}
                                    required
                                    placeholder="votre@email.com"
                                />
                                <Input
                                    label="Téléphone"
                                    type="tel"
                                    name="customerPhone"
                                    value={formData?.customerPhone}
                                    onChange={handleInputChange}
                                    error={errors?.customerPhone}
                                    required
                                    placeholder="+212 6XX XXX XXX"
                                />
                            </div>

                            <Input
                                label="Demandes spéciales (optionnel)"
                                type="text"
                                name="specialRequests"
                                value={formData?.specialRequests}
                                onChange={handleInputChange}
                                placeholder="Régime alimentaire, accessibilité, etc."
                            />
                        </div>

                        {/* Price Summary */}
                        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                  <span className="font-caption text-muted-foreground">
                    Prix par personne:
                  </span>
                                    <span className="font-mono text-card-foreground">
                    {formatPrice(trip?.price)}
                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                  <span className="font-caption text-muted-foreground">
                    Nombre de participants:
                  </span>
                                    <span className="font-body text-card-foreground">
                    {formData?.participants}
                  </span>
                                </div>
                                <div className="border-t border-accent/20 pt-2">
                                    <div className="flex justify-between">
                    <span className="font-heading font-semibold text-card-foreground">
                      Total:
                    </span>
                                        <span className="font-mono font-bold text-lg text-primary">
                      {formatPrice(calculateTotal())}
                    </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Submit Error */}
                        {errors?.submit && (
                            <div className="text-sm text-error bg-error/10 p-3 rounded-md">
                                {errors?.submit}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                className="flex-1"
                            >
                                Annuler
                            </Button>
                            <Button
                                type="submit"
                                variant="default"
                                loading={isLoading}
                                className="flex-1"
                                iconName="Calendar"
                                iconPosition="left"
                                iconSize={16}
                            >
                                Confirmer la réservation
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default QuickBookModal;
