import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProfileSection = ({ user, onUpdateProfile }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        dateOfBirth: user?.dateOfBirth || '',
        nationality: user?.nationality || '',
        address: user?.address || '',
        city: user?.city || '',
        postalCode: user?.postalCode || '',
        emergencyContact: user?.emergencyContact || '',
        emergencyPhone: user?.emergencyPhone || '',
        travelPreferences: user?.travelPreferences || [],
        notifications: {
            email: user?.notifications?.email || true,
            sms: user?.notifications?.sms || false,
            marketing: user?.notifications?.marketing || false
        }
    });

    const nationalityOptions = [
        { value: 'ma', label: 'Marocaine' },
        { value: 'fr', label: 'Française' },
        { value: 'es', label: 'Espagnole' },
        { value: 'de', label: 'Allemande' },
        { value: 'it', label: 'Italienne' },
        { value: 'uk', label: 'Britannique' },
        { value: 'us', label: 'Américaine' },
        { value: 'ca', label: 'Canadienne' },
        { value: 'other', label: 'Autre' }
    ];

    const travelPreferenceOptions = [
        { value: 'cultural', label: 'Voyages culturels' },
        { value: 'adventure', label: 'Aventure' },
        { value: 'luxury', label: 'Voyages de luxe' },
        { value: 'family', label: 'Voyages en famille' },
        { value: 'romantic', label: 'Voyages romantiques' },
        { value: 'photography', label: 'Photographie' },
        { value: 'culinary', label: 'Gastronomie' },
        { value: 'nature', label: 'Nature et randonnée' }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleNotificationChange = (type, checked) => {
        setFormData(prev => ({
            ...prev,
            notifications: {
                ...prev?.notifications,
                [type]: checked
            }
        }));
    };

    const handleSave = () => {
        onUpdateProfile(formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({
            firstName: user?.firstName || '',
            lastName: user?.lastName || '',
            email: user?.email || '',
            phone: user?.phone || '',
            dateOfBirth: user?.dateOfBirth || '',
            nationality: user?.nationality || '',
            address: user?.address || '',
            city: user?.city || '',
            postalCode: user?.postalCode || '',
            emergencyContact: user?.emergencyContact || '',
            emergencyPhone: user?.emergencyPhone || '',
            travelPreferences: user?.travelPreferences || [],
            notifications: {
                email: user?.notifications?.email || true,
                sms: user?.notifications?.sms || false,
                marketing: user?.notifications?.marketing || false
            }
        });
        setIsEditing(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-heading font-bold text-card-foreground">
                        Mon Profil
                    </h2>
                    <p className="text-muted-foreground font-caption">
                        Gérez vos informations personnelles et préférences
                    </p>
                </div>
                {!isEditing ? (
                    <Button
                        variant="outline"
                        onClick={() => setIsEditing(true)}
                        iconName="Edit"
                        iconPosition="left"
                        iconSize={16}
                    >
                        Modifier
                    </Button>
                ) : (
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={handleCancel}
                            iconName="X"
                            iconPosition="left"
                            iconSize={16}
                        >
                            Annuler
                        </Button>
                        <Button
                            variant="default"
                            onClick={handleSave}
                            iconName="Check"
                            iconPosition="left"
                            iconSize={16}
                        >
                            Sauvegarder
                        </Button>
                    </div>
                )}
            </div>
            {/* Profile Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Personal Information */}
                <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                        Informations personnelles
                    </h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Prénom"
                                name="firstName"
                                value={formData?.firstName}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="Votre prénom"
                            />
                            <Input
                                label="Nom"
                                name="lastName"
                                value={formData?.lastName}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="Votre nom"
                            />
                        </div>
                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            value={formData?.email}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="votre@email.com"
                        />
                        <Input
                            label="Téléphone"
                            type="tel"
                            name="phone"
                            value={formData?.phone}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="+212 6XX XXX XXX"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Date de naissance"
                                type="date"
                                name="dateOfBirth"
                                value={formData?.dateOfBirth}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            />
                            <Select
                                label="Nationalité"
                                options={nationalityOptions}
                                value={formData?.nationality}
                                onChange={(value) => handleSelectChange('nationality', value)}
                                disabled={!isEditing}
                                placeholder="Choisir nationalité"
                            />
                        </div>
                    </div>
                </div>

                {/* Address Information */}
                <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                        Adresse
                    </h3>
                    <div className="space-y-4">
                        <Input
                            label="Adresse"
                            name="address"
                            value={formData?.address}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="Votre adresse complète"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Ville"
                                name="city"
                                value={formData?.city}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="Votre ville"
                            />
                            <Input
                                label="Code postal"
                                name="postalCode"
                                value={formData?.postalCode}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="Code postal"
                            />
                        </div>
                    </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                        Contact d'urgence
                    </h3>
                    <div className="space-y-4">
                        <Input
                            label="Nom du contact"
                            name="emergencyContact"
                            value={formData?.emergencyContact}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="Nom de la personne à contacter"
                        />
                        <Input
                            label="Téléphone d'urgence"
                            type="tel"
                            name="emergencyPhone"
                            value={formData?.emergencyPhone}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            placeholder="+212 6XX XXX XXX"
                        />
                    </div>
                </div>

                {/* Travel Preferences */}
                <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                        Préférences de voyage
                    </h3>
                    <Select
                        label="Types de voyages préférés"
                        options={travelPreferenceOptions}
                        value={formData?.travelPreferences}
                        onChange={(value) => handleSelectChange('travelPreferences', value)}
                        disabled={!isEditing}
                        multiple
                        placeholder="Sélectionner vos préférences"
                        description="Choisissez vos types de voyages favoris"
                    />
                </div>
            </div>
            {/* Notification Preferences */}
            <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                    Préférences de notification
                </h3>
                <div className="space-y-3">
                    <Checkbox
                        label="Notifications par email"
                        description="Recevoir les confirmations et mises à jour par email"
                        checked={formData?.notifications?.email}
                        onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
                        disabled={!isEditing}
                    />
                    <Checkbox
                        label="Notifications SMS"
                        description="Recevoir les rappels importants par SMS"
                        checked={formData?.notifications?.sms}
                        onChange={(e) => handleNotificationChange('sms', e?.target?.checked)}
                        disabled={!isEditing}
                    />
                    <Checkbox
                        label="Offres marketing"
                        description="Recevoir les offres spéciales et promotions"
                        checked={formData?.notifications?.marketing}
                        onChange={(e) => handleNotificationChange('marketing', e?.target?.checked)}
                        disabled={!isEditing}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProfileSection;
