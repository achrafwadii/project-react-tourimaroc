import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

import Button from './Button';
import Input from './Input';

const AuthenticationModal = ({ isOpen, onClose, onLogin, onRegister }) => {
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        phone: ''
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

    const validateForm = () => {
        const newErrors = {};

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

        if (!isLoginMode) {
            if (!formData?.firstName) {
                newErrors.firstName = 'Le prénom est requis';
            }
            if (!formData?.lastName) {
                newErrors.lastName = 'Le nom est requis';
            }
            if (!formData?.confirmPassword) {
                newErrors.confirmPassword = 'Confirmez votre mot de passe';
            } else if (formData?.password !== formData?.confirmPassword) {
                newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors)?.length === 0;
    };

    const handleSubmit = async (e) => {
        e?.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        try {
            if (isLoginMode) {
                await onLogin({
                    email: formData?.email,
                    password: formData?.password
                });
            } else {
                await onRegister({
                    email: formData?.email,
                    password: formData?.password,
                    firstName: formData?.firstName,
                    lastName: formData?.lastName,
                    phone: formData?.phone
                });
            }
            onClose();
        } catch (error) {
            setErrors({ submit: error?.message || 'Une erreur est survenue' });
        } finally {
            setIsLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLoginMode(!isLoginMode);
        setFormData({
            email: '',
            password: '',
            confirmPassword: '',
            firstName: '',
            lastName: '',
            phone: ''
        });
        setErrors({});
    };

    const handleSocialLogin = (provider) => {
        console.log(`Login with ${provider}`);
    };

    if (!isOpen) return null;

    const modalContent = (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-background/80 backdrop-blur-sm animate-smooth"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-md bg-card rounded-lg shadow-warm-lg border border-border animate-smooth-slow">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <h2 className="text-xl font-heading font-semibold text-card-foreground">
                        {isLoginMode ? 'Connexion' : 'Créer un compte'}
                    </h2>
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
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Registration Fields */}
                        {!isLoginMode && (
                            <>
                                <div className="grid grid-cols-2 gap-4">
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
                                    label="Téléphone"
                                    type="tel"
                                    name="phone"
                                    value={formData?.phone}
                                    onChange={handleInputChange}
                                    placeholder="+212 6XX XXX XXX"
                                />
                            </>
                        )}

                        {/* Email */}
                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            value={formData?.email}
                            onChange={handleInputChange}
                            error={errors?.email}
                            required
                            placeholder="votre@email.com"
                        />

                        {/* Password */}
                        <Input
                            label="Mot de passe"
                            type="password"
                            name="password"
                            value={formData?.password}
                            onChange={handleInputChange}
                            error={errors?.password}
                            required
                            placeholder="••••••••"
                        />

                        {/* Confirm Password (Registration only) */}
                        {!isLoginMode && (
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
                        )}

                        {/* Submit Error */}
                        {errors?.submit && (
                            <div className="text-sm text-error bg-error/10 p-3 rounded-md">
                                {errors?.submit}
                            </div>
                        )}

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="default"
                            fullWidth
                            loading={isLoading}
                            className="mt-6"
                        >
                            {isLoginMode ? 'Se connecter' : 'Créer le compte'}
                        </Button>
                    </form>

                    {/* Social Login */}
                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card text-muted-foreground font-caption">
                  Ou continuer avec
                </span>
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <Button
                                variant="outline"
                                onClick={() => handleSocialLogin('google')}
                                iconName="Chrome"
                                iconPosition="left"
                                iconSize={16}
                            >
                                Google
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => handleSocialLogin('facebook')}
                                iconName="Facebook"
                                iconPosition="left"
                                iconSize={16}
                            >
                                Facebook
                            </Button>
                        </div>
                    </div>

                    {/* Toggle Mode */}
                    <div className="mt-6 text-center">
            <span className="text-sm text-muted-foreground font-caption">
              {isLoginMode ? 'Pas encore de compte ?' : 'Déjà un compte ?'}
            </span>
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="ml-2 text-sm font-medium text-primary hover:text-primary/80 animate-smooth"
                        >
                            {isLoginMode ? 'Créer un compte' : 'Se connecter'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default AuthenticationModal;
