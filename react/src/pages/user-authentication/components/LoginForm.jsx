import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const LoginForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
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

        setErrors(newErrors);
        return Object.keys(newErrors)?.length === 0;
    };

    const handleSubmit = (e) => {
        e?.preventDefault();

        if (!validateForm()) return;

        // Mock validation for demo
        if (formData?.email !== 'user@tourimaroc.com' || formData?.password !== 'password123') {
            setErrors({ submit: 'Email ou mot de passe incorrect. Utilisez: user@tourimaroc.com / password123' });
            return;
        }

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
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
                label="Mot de passe"
                type="password"
                name="password"
                value={formData?.password}
                onChange={handleInputChange}
                error={errors?.password}
                required
                placeholder="••••••••"
            />
            <div className="flex items-center justify-between">
                <Checkbox
                    label="Se souvenir de moi"
                    name="rememberMe"
                    checked={formData?.rememberMe}
                    onChange={handleInputChange}
                />

                <button
                    type="button"
                    className="text-sm text-primary hover:text-primary/80 animate-smooth font-caption"
                >
                    Mot de passe oublié ?
                </button>
            </div>
            {errors?.submit && (
                <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                        <Icon name="AlertCircle" size={16} className="text-error mt-0.5" />
                        <p className="text-sm text-error font-caption">{errors?.submit}</p>
                    </div>
                </div>
            )}
            <Button
                type="submit"
                variant="default"
                fullWidth
                loading={isLoading}
                iconName="LogIn"
                iconPosition="left"
                iconSize={16}
                className="mt-6"
            >
                Se connecter
            </Button>
        </form>
    );
};

export default LoginForm;
