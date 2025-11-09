import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';


const RegisterForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        acceptTerms: false,
        emailNotifications: true,
        smsNotifications: false
    });
    const [errors, setErrors] = useState({});

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e?.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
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

        if (!formData?.firstName) {
            newErrors.firstName = 'Le prénom est requis';
        }

        if (!formData?.lastName) {
            newErrors.lastName = 'Le nom est requis';
        }

        if (!formData?.email) {
            newErrors.email = 'L\'email est requis';
        } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
            newErrors.email = 'Format d\'email invalide';
        }

        if (!formData?.password) {
            newErrors.password = 'Le mot de passe est requis';
        } else if (formData?.password?.length < 6) {
            newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
        }

        if (!formData?.confirmPassword) {
            newErrors.confirmPassword = 'Confirmez votre mot de passe';
        } else if (formData?.password !== formData?.confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }

        if (!formData?.acceptTerms) {
            newErrors.acceptTerms = 'Vous devez accepter les conditions d\'utilisation';
        }

        setErrors(newErrors);
        return Object.keys(newErrors)?.length === 0;
    };

    const handleSubmit = (e) => {
        e?.preventDefault();

        if (!validateForm()) return;

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Prénom"
                    type="text"
                    name="firstName"
                    value={formData?.firstName}
                    onChange={handleInputChange}
                    error={errors?.firstName}
                    required
                    placeholder="Votre prénom"
                />

                <Input
                    label="Nom"
                    type="text"
                    name="lastName"
                    value={formData?.lastName}
                    onChange={handleInputChange}
                    error={errors?.lastName}
                    required
                    placeholder="Votre nom"
                />
            </div>
            <Input
                label="Adresse email"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                error={errors?.email}
                required
                placeholder="votre@email.com"
            />
            <Input
                label="Numéro de téléphone"
                type="tel"
                name="phone"
                value={formData?.phone}
                onChange={handleInputChange}
                placeholder="+212 6XX XXX XXX"
                description="Optionnel - pour les confirmations SMS"
            />
            <Input
                label="Mot de passe"
                type="password"
                name="password"
                value={formData?.password}
                onChange={handleInputChange}
                error={errors?.password}
                required
                placeholder="••••••••"
                description="Au moins 6 caractères"
            />
            <Input
                label="Confirmer le mot de passe"
                type="password"
                name="confirmPassword"
                value={formData?.confirmPassword}
                onChange={handleInputChange}
                error={errors?.confirmPassword}
                required
                placeholder="••••••••"
            />
            <div className="space-y-3 pt-2">
                <Checkbox
                    label="J'accepte les conditions d'utilisation et la politique de confidentialité"
                    name="acceptTerms"
                    checked={formData?.acceptTerms}
                    onChange={handleInputChange}
                    error={errors?.acceptTerms}
                    required
                />

                <div className="space-y-2">
                    <p className="text-sm font-caption text-muted-foreground">Préférences de notification :</p>
                    <Checkbox
                        label="Recevoir les offres spéciales par email"
                        name="emailNotifications"
                        checked={formData?.emailNotifications}
                        onChange={handleInputChange}
                    />
                    <Checkbox
                        label="Recevoir les confirmations par SMS"
                        name="smsNotifications"
                        checked={formData?.smsNotifications}
                        onChange={handleInputChange}
                    />
                </div>
            </div>
            <Button
                type="submit"
                variant="default"
                fullWidth
                loading={isLoading}
                iconName="UserPlus"
                iconPosition="left"
                iconSize={16}
                className="mt-6"
            >
                Créer mon compte
            </Button>
        </form>
    );
};

export default RegisterForm;
