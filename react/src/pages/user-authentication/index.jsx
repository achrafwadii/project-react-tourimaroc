import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import AuthenticationTabs from './components/AuthenticationTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialAuthSection from './components/SocialAuthSection';
import TrustSignals from './components/TrustSignals';
import Icon from '../../components/AppIcon';

const UserAuthentication = () => {
    const [activeTab, setActiveTab] = useState('login');
    const [isLoading, setIsLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Get the intended destination from location state
    const from = location?.state?.from?.pathname || '/user-dashboard';

    const handleLogin = async (loginData) => {
        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Mock successful login
            localStorage.setItem('user', JSON.stringify({
                id: 1,
                email: loginData?.email,
                firstName: 'Ahmed',
                lastName: 'Benali',
                role: 'user',
                loginTime: new Date()?.toISOString()
            }));

            setIsAuthenticated(true);

            // Navigate to intended destination or dashboard
            navigate(from, { replace: true });
        } catch (error) {
            console.error('Login error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegister = async (registerData) => {
        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Mock successful registration
            localStorage.setItem('user', JSON.stringify({
                id: Date.now(),
                email: registerData?.email,
                firstName: registerData?.firstName,
                lastName: registerData?.lastName,
                phone: registerData?.phone,
                role: 'user',
                registrationDate: new Date()?.toISOString(),
                emailNotifications: registerData?.emailNotifications,
                smsNotifications: registerData?.smsNotifications
            }));

            setIsAuthenticated(true);

            // Navigate to dashboard after successful registration
            navigate('/user-dashboard', { replace: true });
        } catch (error) {
            console.error('Registration error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSocialLogin = (provider) => {
        console.log(`Social login with ${provider}`);
        // Mock social login - in real app, this would redirect to OAuth provider
        alert(`Connexion avec ${provider} sera disponible prochainement`);
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        setIsAuthenticated(false);
        navigate('/home-page');
    };

    return (
        <div className="min-h-screen bg-background">
            <NavigationBar
                isAuthenticated={isAuthenticated}
                onAuthClick={() => {}}
                onLogout={handleLogout}
            />

            <div className="container mx-auto px-4 py-8">
                <div className="max-w-md mx-auto">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon name="Mountain" size={32} color="white" />
                        </div>
                        <h1 className="text-2xl font-heading font-bold text-foreground mb-2">
                            Bienvenue sur TouriMaroc
                        </h1>
                        <p className="text-muted-foreground font-caption">
                            {activeTab === 'login' ?'Connectez-vous pour accéder à vos réservations' :'Créez votre compte pour découvrir le Maroc'
                            }
                        </p>
                    </div>

                    {/* Authentication Card */}
                    <div className="bg-card rounded-lg shadow-warm-lg border border-border p-6">
                        <AuthenticationTabs
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                        />

                        {activeTab === 'login' ? (
                            <LoginForm
                                onSubmit={handleLogin}
                                isLoading={isLoading}
                            />
                        ) : (
                            <RegisterForm
                                onSubmit={handleRegister}
                                isLoading={isLoading}
                            />
                        )}

                        <SocialAuthSection
                            onSocialLogin={handleSocialLogin}
                        />
                    </div>

                    <TrustSignals />

                    {/* Help Section */}
                    <div className="mt-8 text-center">
                        <p className="text-sm text-muted-foreground font-caption mb-2">
                            Besoin d'aide ?
                        </p>
                        <div className="flex justify-center space-x-4">
                            <button className="text-sm text-primary hover:text-primary/80 animate-smooth">
                                Centre d'aide
                            </button>
                            <span className="text-muted-foreground">•</span>
                            <button className="text-sm text-primary hover:text-primary/80 animate-smooth">
                                Nous contacter
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserAuthentication;
