import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import NavigationBar from '../../components/ui/NavigationBar';
import AuthenticationModal from '../../components/ui/AuthenticationModal';
import HeroSection from './components/HeroSection';
import QuickFilterBar from './components/QuickFilterBar';
import FeaturedTripsSection from './components/FeaturedTripsSection';
import TestimonialsSection from './components/TestimonialsSection';
import NewsletterSection from './components/NewsletterSection';

const HomePage = () => {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState('user');
    const [currentLanguage, setCurrentLanguage] = useState('fr');

    useEffect(() => {
        // Check for saved authentication state
        const savedAuth = localStorage.getItem('isAuthenticated');
        const savedRole = localStorage.getItem('userRole');
        const savedLanguage = localStorage.getItem('currentLanguage');

        if (savedAuth === 'true') {
            setIsAuthenticated(true);
            setUserRole(savedRole || 'user');
        }

        if (savedLanguage) {
            setCurrentLanguage(savedLanguage);
        }
    }, []);

    const handleAuthClick = () => {
        setIsAuthModalOpen(true);
    };

    const handleAuthClose = () => {
        setIsAuthModalOpen(false);
    };

    const handleLogin = async (credentials) => {
        // Mock authentication logic
        const mockUsers = [
            { email: 'admin@tourimaroc.ma', password: 'admin123', role: 'admin', name: 'Administrateur' },
            { email: 'user@example.com', password: 'user123', role: 'user', name: 'Utilisateur Test' }
        ];

        const user = mockUsers?.find(u => u?.email === credentials?.email && u?.password === credentials?.password);

        if (user) {
            setIsAuthenticated(true);
            setUserRole(user?.role);
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userRole', user?.role);
            localStorage.setItem('userName', user?.name);
            setIsAuthModalOpen(false);
        } else {
            throw new Error('Email ou mot de passe incorrect. Utilisez admin@tourimaroc.ma / admin123 ou user@example.com / user123');
        }
    };

    const handleRegister = async (userData) => {
        // Mock registration logic
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsAuthenticated(true);
        setUserRole('user');
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', 'user');
        localStorage.setItem('userName', `${userData?.firstName} ${userData?.lastName}`);
        setIsAuthModalOpen(false);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserRole('user');
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userName');
    };

    const handleFilterChange = (activeFilter) => {
        // Handle filter changes from QuickFilterBar
        console.log('Active filter:', activeFilter);
    };

    return (
        <>
            <Helmet>
                <title>TouriMaroc - Découvrez le Maroc avec nos voyages organisés</title>
                <meta
                    name="description"
                    content="Explorez les merveilles du Maroc avec TouriMaroc. Voyages organisés authentiques vers le Sahara, l'Atlas, les villes impériales et la côte atlantique. Réservez votre aventure marocaine dès maintenant."
                />
                <meta name="keywords" content="voyage Maroc, circuit Maroc, Sahara, Atlas, Marrakech, Fès, voyage organisé, tourisme Maroc" />
                <meta property="og:title" content="TouriMaroc - Découvrez le Maroc avec nos voyages organisés" />
                <meta property="og:description" content="Explorez les merveilles du Maroc avec nos voyages organisés authentiques" />
                <meta property="og:image" content="https://images.unsplash.com/photo-1539650116574-75c0c6d73c6e" />
                <meta property="og:url" content="https://tourimaroc.ma" />
                <link rel="canonical" href="https://tourimaroc.ma" />
            </Helmet>
            <div className="min-h-screen bg-background">
                {/* Navigation */}
                <NavigationBar
                    isAuthenticated={isAuthenticated}
                    userRole={userRole}
                    onAuthClick={handleAuthClick}
                    onLogout={handleLogout}
                />

                {/* Main Content */}
                <main>
                    {/* Hero Section */}
                    <HeroSection />

                    {/* Quick Filter Bar */}
                    <QuickFilterBar onFilterChange={handleFilterChange} />

                    {/* Featured Trips Section */}
                    <FeaturedTripsSection />

                    {/* Testimonials Section */}
                    <TestimonialsSection />

                    {/* Newsletter Section */}
                    <NewsletterSection />
                </main>

                {/* Footer */}
                <footer className="bg-card border-t border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {/* Company Info */}
                            <div className="lg:col-span-1">
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">TM</span>
                                    </div>
                                    <span className="font-heading font-bold text-xl text-card-foreground">TouriMaroc</span>
                                </div>
                                <p className="text-muted-foreground font-caption mb-4">
                                    Votre partenaire de confiance pour découvrir les merveilles du Maroc.
                                    Voyages authentiques et expériences inoubliables depuis 2009.
                                </p>
                                <div className="flex space-x-3">
                                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                        <span className="sr-only">Facebook</span>
                                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                            <span className="text-sm font-bold">f</span>
                                        </div>
                                    </a>
                                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                        <span className="sr-only">Instagram</span>
                                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                            <span className="text-sm font-bold">@</span>
                                        </div>
                                    </a>
                                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                        <span className="sr-only">Twitter</span>
                                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                            <span className="text-sm font-bold">t</span>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div>
                                <h3 className="font-heading font-semibold text-card-foreground mb-4">Liens rapides</h3>
                                <ul className="space-y-2">
                                    <li><a href="/trip-listings" className="text-muted-foreground hover:text-primary transition-colors font-caption">Nos voyages</a></li>
                                    <li><a href="/user-dashboard" className="text-muted-foreground hover:text-primary transition-colors font-caption">Mon compte</a></li>
                                    <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-caption">À propos</a></li>
                                    <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-caption">Contact</a></li>
                                </ul>
                            </div>

                            {/* Destinations */}
                            <div>
                                <h3 className="font-heading font-semibold text-card-foreground mb-4">Destinations</h3>
                                <ul className="space-y-2">
                                    <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-caption">Marrakech</a></li>
                                    <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-caption">Désert du Sahara</a></li>
                                    <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-caption">Montagnes de l'Atlas</a></li>
                                    <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-caption">Chefchaouen</a></li>
                                </ul>
                            </div>

                            {/* Contact */}
                            <div>
                                <h3 className="font-heading font-semibold text-card-foreground mb-4">Contact</h3>
                                <ul className="space-y-2">
                                    <li className="text-muted-foreground font-caption">+212 5XX XXX XXX</li>
                                    <li className="text-muted-foreground font-caption">contact@tourimaroc.ma</li>
                                    <li className="text-muted-foreground font-caption">Marrakech, Maroc</li>
                                </ul>
                            </div>
                        </div>

                        <div className="border-t border-border mt-8 pt-8 text-center">
                            <p className="text-muted-foreground font-caption">
                                © {new Date()?.getFullYear()} TouriMaroc. Tous droits réservés.
                            </p>
                        </div>
                    </div>
                </footer>

                {/* Authentication Modal */}
                <AuthenticationModal
                    isOpen={isAuthModalOpen}
                    onClose={handleAuthClose}
                    onLogin={handleLogin}
                    onRegister={handleRegister}
                />
            </div>
        </>
    );
};

export default HomePage;
