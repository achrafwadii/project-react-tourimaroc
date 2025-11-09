import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import AuthenticationModal from '../../components/ui/AuthenticationModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ReservationCard from './components/ReservationCard';
import HistoryCard from './components/HistoryCard';
import ProfileSection from './components/ProfileSection';
import StatsOverview from './components/StatsOverview';
import QuickActions from './components/QuickActions';

const UserDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('current');
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(true);
    const [userRole, setUserRole] = useState('user');
    const [filterStatus, setFilterStatus] = useState('all');

    // Mock user data
    const userData = {
        id: 1,
        firstName: "Amina",
        lastName: "Benali",
        email: "amina.benali@email.com",
        phone: "+212 661 234 567",
        dateOfBirth: "1990-05-15",
        nationality: "ma",
        address: "123 Avenue Mohammed V",
        city: "Casablanca",
        postalCode: "20000",
        emergencyContact: "Hassan Benali",
        emergencyPhone: "+212 662 345 678",
        travelPreferences: ["cultural", "adventure", "photography"],
        notifications: {
            email: true,
            sms: false,
            marketing: true
        },
        memberSince: "2022-03-15",
        loyaltyLevel: "Gold"
    };

    // Mock current reservations
    const currentReservations = [
        {
            id: 1,
            bookingReference: "TM-2024-001",
            tripTitle: "Circuit Impérial - Villes Royales",
            destination: "Fès, Meknès, Rabat",
            image: "https://images.unsplash.com/photo-1558477280-b16731651f21",
            imageAlt: "Vue panoramique de la médina de Fès avec ses toits en terre cuite et minarets au coucher du soleil",
            startDate: "2024-12-15",
            endDate: "2024-12-22",
            duration: "8 jours",
            guests: 2,
            totalPrice: 12500,
            status: "confirmed",
            paymentStatus: "paid",
            paymentMethod: "Carte bancaire",
            bookingDate: "2024-10-15"
        },
        {
            id: 2,
            bookingReference: "TM-2024-002",
            tripTitle: "Aventure dans le Sahara",
            destination: "Merzouga, Erg Chebbi",
            image: "https://images.unsplash.com/photo-1731355775971-222e762d8887",
            imageAlt: "Caravane de chameaux traversant les dunes dorées du désert du Sahara au lever du soleil",
            startDate: "2025-01-10",
            endDate: "2025-01-14",
            duration: "5 jours",
            guests: 1,
            totalPrice: 8900,
            status: "pending",
            paymentStatus: "pending",
            paymentMethod: "Virement bancaire",
            bookingDate: "2024-10-28"
        },
        {
            id: 3,
            bookingReference: "TM-2024-003",
            tripTitle: "Randonnée Atlas & Vallées",
            destination: "Imlil, Vallée d'Ourika",
            image: "https://images.unsplash.com/photo-1711958633920-d09bb0c35d50",
            imageAlt: "Sentier de randonnée dans les montagnes de l'Atlas avec vue sur vallées verdoyantes et villages berbères",
            startDate: "2025-02-20",
            endDate: "2025-02-25",
            duration: "6 jours",
            guests: 4,
            totalPrice: 15600,
            status: "confirmed",
            paymentStatus: "paid",
            paymentMethod: "PayPal",
            bookingDate: "2024-10-20"
        }];


    // Mock booking history
    const bookingHistory = [
        {
            id: 4,
            bookingReference: "TM-2024-004",
            tripTitle: "Découverte de Marrakech",
            destination: "Marrakech, Essaouira",
            image: "https://images.unsplash.com/photo-1637531114994-ef00c3f54387",
            imageAlt: "Place Jemaa el-Fna à Marrakech avec ses étals colorés et la mosquée Koutoubia en arrière-plan",
            startDate: "2024-08-10",
            endDate: "2024-08-16",
            duration: "7 jours",
            guests: 2,
            totalPrice: 11200,
            status: "completed",
            userReview: {
                rating: 5,
                comment: "Voyage absolument magnifique ! Guide exceptionnel et organisation parfaite."
            }
        },
        {
            id: 5,
            bookingReference: "TM-2024-005",
            tripTitle: "Charme de Chefchaouen",
            destination: "Chefchaouen, Tétouan",
            image: "https://images.unsplash.com/photo-1592151365082-14ce084c1a8b",
            imageAlt: "Rues bleues pittoresques de Chefchaouen avec maisons traditionnelles et escaliers en pierre",
            startDate: "2024-06-05",
            endDate: "2024-06-09",
            duration: "5 jours",
            guests: 1,
            totalPrice: 6800,
            status: "completed",
            userReview: null
        },
        {
            id: 6,
            bookingReference: "TM-2024-006",
            tripTitle: "Côte Atlantique & Surf",
            destination: "Agadir, Taghazout",
            image: "https://images.unsplash.com/photo-1674142673848-c7c9bf5d5916",
            imageAlt: "Plage d\'Agadir avec surfeurs sur les vagues et palmiers le long de la côte atlantique",
            startDate: "2024-04-15",
            endDate: "2024-04-20",
            duration: "6 jours",
            guests: 3,
            totalPrice: 9500,
            status: "completed",
            userReview: {
                rating: 4,
                comment: "Très bonne expérience, plages magnifiques et cours de surf excellents."
            }
        }];


    // Mock stats
    const userStats = {
        totalTrips: currentReservations?.length + bookingHistory?.length,
        destinationsVisited: 8,
        loyaltyPoints: 2450,
        totalSavings: 1200
    };

    // Mock pending actions
    const pendingActions = [
        {
            id: 'payment-pending',
            title: 'Paiement en attente',
            description: 'Finaliser le paiement pour votre voyage au Sahara',
            icon: 'CreditCard',
            color: 'text-warning bg-warning/10',
            action: 'payment',
            reservationId: 2,
            buttonText: 'Payer'
        }];


    const tabs = [
        { id: 'current', label: 'Réservations Actuelles', icon: 'Calendar' },
        { id: 'history', label: 'Historique', icon: 'Clock' },
        { id: 'profile', label: 'Profil', icon: 'User' }];


    const statusFilters = [
        { id: 'all', label: 'Toutes' },
        { id: 'confirmed', label: 'Confirmées' },
        { id: 'pending', label: 'En attente' },
        { id: 'cancelled', label: 'Annulées' }];


    const filteredReservations = currentReservations?.filter((reservation) => {
        if (filterStatus === 'all') return true;
        return reservation?.status === filterStatus;
    });

    const handleAuthClick = () => {
        setIsAuthModalOpen(true);
    };

    const handleLogin = async (credentials) => {
        console.log('Login attempt:', credentials);
        // Mock login validation
        if (credentials?.email === "amina.benali@email.com" && credentials?.password === "password123") {
            setIsAuthenticated(true);
            setUserRole('user');
            return Promise.resolve();
        } else {
            return Promise.reject(new Error('Email ou mot de passe incorrect. Utilisez: amina.benali@email.com / password123'));
        }
    };

    const handleRegister = async (userData) => {
        console.log('Register attempt:', userData);
        setIsAuthenticated(true);
        setUserRole('user');
        return Promise.resolve();
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserRole('user');
        navigate('/home-page');
    };

    const handleViewDetails = (reservation) => {
        navigate('/trip-details', { state: { tripId: reservation?.id } });
    };

    const handleCancelRequest = (reservation) => {
        console.log('Cancel request for:', reservation?.bookingReference);
        // Mock cancel request
        alert(`Demande d'annulation envoyée pour la réservation ${reservation?.bookingReference}`);
    };

    const handleDownloadReceipt = (trip) => {
        console.log('Download receipt for:', trip?.bookingReference);
        // Mock download
        alert(`Téléchargement du reçu pour ${trip?.bookingReference}`);
    };

    const handleWriteReview = (trip) => {
        console.log('Write review for:', trip?.bookingReference);
        // Mock review modal
        alert(`Écrire un avis pour ${trip?.tripTitle}`);
    };

    const handleUpdateProfile = (profileData) => {
        console.log('Update profile:', profileData);
        // Mock profile update
        alert('Profil mis à jour avec succès !');
    };

    // Redirect if not authenticated
    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/user-authentication');
        }
    }, [isAuthenticated, navigate]);

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="min-h-screen bg-background">
            <NavigationBar
                isAuthenticated={isAuthenticated}
                userRole={userRole}
                onAuthClick={handleAuthClick}
                onLogout={handleLogout} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-heading font-bold text-foreground">
                                Bonjour, {userData?.firstName} !
                            </h1>
                            <p className="text-muted-foreground font-caption mt-1">
                                Gérez vos réservations et découvrez de nouveaux voyages
                            </p>
                        </div>
                        <div className="mt-4 sm:mt-0 flex items-center space-x-2">
                            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-caption">
                                Membre {userData?.loyaltyLevel}
                            </div>
                            <span className="text-sm text-muted-foreground font-caption">
                Depuis {new Date(userData.memberSince)?.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
              </span>
                        </div>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="mb-8">
                    <StatsOverview stats={userStats} />
                </div>

                {/* Navigation Tabs */}
                <div className="mb-6">
                    <div className="border-b border-border">
                        <nav className="flex space-x-8 overflow-x-auto">
                            {tabs?.map((tab) =>
                                <button
                                    key={tab?.id}
                                    onClick={() => setActiveTab(tab?.id)}
                                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-body font-medium text-sm whitespace-nowrap animate-smooth ${
                                        activeTab === tab?.id ?
                                            'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'}`
                                    }>

                                    <Icon name={tab?.icon} size={16} />
                                    <span>{tab?.label}</span>
                                </button>
                            )}
                        </nav>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                    {activeTab === 'current' &&
                        <>
                            {/* Quick Actions */}
                            <QuickActions pendingActions={pendingActions} />

                            {/* Filters */}
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-caption text-muted-foreground">Filtrer par statut:</span>
                                {statusFilters?.map((filter) =>
                                    <Button
                                        key={filter?.id}
                                        variant={filterStatus === filter?.id ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => setFilterStatus(filter?.id)}>

                                        {filter?.label}
                                    </Button>
                                )}
                            </div>

                            {/* Current Reservations */}
                            <div>
                                <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                                    Vos réservations actuelles ({filteredReservations?.length})
                                </h2>
                                {filteredReservations?.length > 0 ?
                                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {filteredReservations?.map((reservation) =>
                                            <ReservationCard
                                                key={reservation?.id}
                                                reservation={reservation}
                                                onViewDetails={handleViewDetails}
                                                onCancelRequest={handleCancelRequest} />

                                        )}
                                    </div> :

                                    <div className="text-center py-12 bg-card border border-border rounded-lg">
                                        <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
                                        <h3 className="font-heading font-medium text-lg text-card-foreground mb-2">
                                            Aucune réservation trouvée
                                        </h3>
                                        <p className="text-muted-foreground font-caption mb-6">
                                            {filterStatus === 'all' ? 'Vous n\'avez pas encore de réservations actives' :
                                                `Aucune réservation avec le statut "${statusFilters?.find((f) => f?.id === filterStatus)?.label}"`
                                            }
                                        </p>
                                        <Button
                                            variant="default"
                                            onClick={() => navigate('/trip-listings')}
                                            iconName="Search"
                                            iconPosition="left"
                                            iconSize={16}>

                                            Découvrir nos voyages
                                        </Button>
                                    </div>
                                }
                            </div>
                        </>
                    }

                    {activeTab === 'history' &&
                        <div>
                            <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                                Historique de vos voyages ({bookingHistory?.length})
                            </h2>
                            {bookingHistory?.length > 0 ?
                                <div className="space-y-4">
                                    {bookingHistory?.map((trip) =>
                                        <HistoryCard
                                            key={trip?.id}
                                            trip={trip}
                                            onDownloadReceipt={handleDownloadReceipt}
                                            onWriteReview={handleWriteReview} />

                                    )}
                                </div> :

                                <div className="text-center py-12 bg-card border border-border rounded-lg">
                                    <Icon name="Clock" size={48} className="mx-auto text-muted-foreground mb-4" />
                                    <h3 className="font-heading font-medium text-lg text-card-foreground mb-2">
                                        Aucun voyage dans l'historique
                                    </h3>
                                    <p className="text-muted-foreground font-caption mb-6">
                                        Vos voyages terminés apparaîtront ici
                                    </p>
                                    <Button
                                        variant="default"
                                        onClick={() => navigate('/trip-listings')}
                                        iconName="Search"
                                        iconPosition="left"
                                        iconSize={16}>

                                        Réserver votre premier voyage
                                    </Button>
                                </div>
                            }
                        </div>
                    }

                    {activeTab === 'profile' &&
                        <ProfileSection
                            user={userData}
                            onUpdateProfile={handleUpdateProfile} />

                    }
                </div>
            </div>
            {/* Authentication Modal */}
            <AuthenticationModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onLogin={handleLogin}
                onRegister={handleRegister} />

        </div>);

};

export default UserDashboard;
