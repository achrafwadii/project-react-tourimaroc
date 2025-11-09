import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import AuthenticationModal from '../../components/ui/AuthenticationModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import DashboardStats from './components/DashboardStats';
import RecentActivity from './components/RecentActivity';
import PopularDestinations from './components/PopularDestinations';
import TripsManagement from './components/TripsManagement';
import ReservationsManagement from './components/ReservationsManagement';
import UsersManagement from './components/UsersManagement';
import ReportsAnalytics from './components/ReportsAnalytics';

const AdminPanel = () => {
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(true);
    const [userRole, setUserRole] = useState('admin');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [currentUser, setCurrentUser] = useState({
        firstName: 'Elena',
        lastName: 'Rodriguez',
        email: 'elena.rodriguez@tourimaroc.com',
        role: 'admin'
    });

    useEffect(() => {
        // Simulate authentication check
        const checkAuth = () => {
            const adminToken = localStorage.getItem('adminToken');
            if (!adminToken) {
                setIsAuthenticated(false);
                setIsAuthModalOpen(true);
            }
        };

        checkAuth();
    }, []);

    const handleAuthClick = () => {
        setIsAuthModalOpen(true);
    };

    const handleLogin = async (credentials) => {
        // Mock admin authentication
        const adminCredentials = {
            email: 'admin@tourimaroc.com',
            password: 'admin123'
        };

        if (credentials?.email === adminCredentials?.email &&
            credentials?.password === adminCredentials?.password) {
            localStorage.setItem('adminToken', 'mock-admin-token');
            setIsAuthenticated(true);
            setUserRole('admin');
            setCurrentUser({
                firstName: 'Elena',
                lastName: 'Rodriguez',
                email: credentials?.email,
                role: 'admin'
            });
            setIsAuthModalOpen(false);
        } else {
            throw new Error('Identifiants administrateur invalides. Utilisez admin@tourimaroc.com / admin123');
        }
    };

    const handleRegister = async (userData) => {
        throw new Error('L\'inscription d\'administrateur n\'est pas autorisée via cette interface');
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setIsAuthenticated(false);
        setUserRole('user');
        setCurrentUser(null);
        navigate('/home-page');
    };

    const tabs = [
        {
            id: 'dashboard',
            label: 'Tableau de bord',
            icon: 'BarChart3'
        },
        {
            id: 'trips',
            label: 'Voyages',
            icon: 'MapPin'
        },
        {
            id: 'reservations',
            label: 'Réservations',
            icon: 'Calendar'
        },
        {
            id: 'users',
            label: 'Utilisateurs',
            icon: 'Users'
        },
        {
            id: 'reports',
            label: 'Rapports',
            icon: 'FileText'
        }
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-8">
                        <DashboardStats />
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <RecentActivity />
                            <PopularDestinations />
                        </div>
                    </div>
                );
            case 'trips':
                return <TripsManagement />;
            case 'reservations':
                return <ReservationsManagement />;
            case 'users':
                return <UsersManagement />;
            case 'reports':
                return <ReportsAnalytics />;
            default:
                return null;
        }
    };

    if (!isAuthenticated) {
        return (
            <>
                <NavigationBar
                    isAuthenticated={false}
                    onAuthClick={handleAuthClick}
                />
                <div className="min-h-screen bg-background flex items-center justify-center p-4">
                    <div className="max-w-md w-full bg-card rounded-lg border border-border p-8 shadow-warm text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Icon name="Shield" size={32} className="text-primary" />
                        </div>
                        <h1 className="text-2xl font-heading font-bold text-card-foreground mb-4">
                            Accès Administrateur
                        </h1>
                        <p className="text-muted-foreground font-caption mb-6">
                            Veuillez vous connecter avec vos identifiants administrateur pour accéder au panneau de gestion.
                        </p>
                        <Button
                            variant="default"
                            onClick={handleAuthClick}
                            iconName="LogIn"
                            iconPosition="left"
                            iconSize={16}
                            fullWidth
                        >
                            Se connecter
                        </Button>
                    </div>
                </div>
                <AuthenticationModal
                    isOpen={isAuthModalOpen}
                    onClose={() => setIsAuthModalOpen(false)}
                    onLogin={handleLogin}
                    onRegister={handleRegister}
                />
            </>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <NavigationBar
                isAuthenticated={isAuthenticated}
                userRole={userRole}
                onAuthClick={handleAuthClick}
                onLogout={handleLogout}
            />
            <div className="flex">
                {/* Sidebar */}
                <div className="hidden lg:block w-64 bg-card border-r border-border min-h-screen">
                    <div className="p-6">
                        <div className="flex items-center space-x-3 mb-8">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <Icon name="Settings" size={20} color="white" />
                            </div>
                            <div>
                                <h2 className="font-heading font-semibold text-card-foreground">
                                    Admin Panel
                                </h2>
                                <p className="text-sm font-caption text-muted-foreground">
                                    TouriMaroc
                                </p>
                            </div>
                        </div>

                        <nav className="space-y-2">
                            {tabs?.map((tab) => (
                                <button
                                    key={tab?.id}
                                    onClick={() => setActiveTab(tab?.id)}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left font-body font-medium animate-smooth ${
                                        activeTab === tab?.id
                                            ? 'bg-primary text-white' :'text-muted-foreground hover:text-card-foreground hover:bg-muted'
                                    }`}
                                >
                                    <Icon name={tab?.icon} size={20} />
                                    <span>{tab?.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* User Info */}
                    <div className="absolute bottom-0 left-0 right-0 lg:right-64 p-6 border-t border-border bg-card">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                <Icon name="User" size={20} className="text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-body font-medium text-card-foreground truncate">
                                    {currentUser?.firstName} {currentUser?.lastName}
                                </p>
                                <p className="text-sm font-caption text-muted-foreground truncate">
                                    Administrateur
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 lg:ml-0">
                    {/* Mobile Header */}
                    <div className="lg:hidden bg-card border-b border-border p-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-xl font-heading font-semibold text-card-foreground">
                                {tabs?.find(tab => tab?.id === activeTab)?.label}
                            </h1>
                            <div className="flex items-center space-x-2">
                                {tabs?.map((tab) => (
                                    <button
                                        key={tab?.id}
                                        onClick={() => setActiveTab(tab?.id)}
                                        className={`p-2 rounded-lg animate-smooth ${
                                            activeTab === tab?.id
                                                ? 'bg-primary text-white' :'text-muted-foreground hover:text-card-foreground hover:bg-muted'
                                        }`}
                                    >
                                        <Icon name={tab?.icon} size={20} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-6 lg:p-8 pb-24 lg:pb-8">
                        <div className="hidden lg:block mb-8">
                            <h1 className="text-3xl font-heading font-bold text-card-foreground mb-2">
                                {tabs?.find(tab => tab?.id === activeTab)?.label}
                            </h1>
                            <p className="text-muted-foreground font-caption">
                                Gérez votre plateforme TouriMaroc depuis ce panneau d'administration
                            </p>
                        </div>

                        {renderTabContent()}
                    </div>
                </div>
            </div>
            <AuthenticationModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onLogin={handleLogin}
                onRegister={handleRegister}
            />
        </div>
    );
};

export default AdminPanel;
