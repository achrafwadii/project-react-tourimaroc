import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import AuthenticationModal from '../../components/ui/AuthenticationModal';
import BookingConfirmationModal from '../../components/ui/BookingConfirmationModal';
import FilterPanel from './components/FilterPanel';
import SortControls from './components/SortControls';
import TripGrid from './components/TripGrid';
import QuickBookModal from './components/QuickBookModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TripListings = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState('user');
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [showBookingConfirmation, setShowBookingConfirmation] = useState(false);
    const [showQuickBookModal, setShowQuickBookModal] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [bookingData, setBookingData] = useState(null);
    const [isFilterCollapsed, setIsFilterCollapsed] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [viewMode, setViewMode] = useState('grid');

    // Filter and sort state
    const [filters, setFilters] = useState({
        search: searchParams?.get('search') || '',
        region: searchParams?.get('region') || '',
        priceRange: {
            min: searchParams?.get('minPrice') || '',
            max: searchParams?.get('maxPrice') || ''
        },
        duration: searchParams?.get('duration') || '',
        startDate: searchParams?.get('startDate') || '',
        endDate: searchParams?.get('endDate') || '',
        difficulty: searchParams?.get('difficulty') || '',
        categories: searchParams?.get('categories') ? searchParams?.get('categories')?.split(',') : []
    });

    const [sortBy, setSortBy] = useState(searchParams?.get('sortBy') || 'popularity');
    const [sortOrder, setSortOrder] = useState(searchParams?.get('sortOrder') || 'desc');
    const [filteredTrips, setFilteredTrips] = useState([]);

    // Mock trips data
    const mockTrips = [
        {
            id: 1,
            title: "Découverte des Villes Impériales",
            image: "https://images.unsplash.com/photo-1558477280-b16731651f21",
            imageAlt: "Vue panoramique de la médina de Fès avec ses toits en terre cuite et minarets au coucher du soleil",
            description: "Un voyage fascinant à travers l'histoire du Maroc en visitant les quatre villes impériales : Rabat, Meknès, Fès et Marrakech. Découvrez l'architecture mauresque, les souks colorés et la richesse culturelle de ces cités millénaires.",
            destination: "Fès, Marrakech, Rabat, Meknès",
            region: "imperial",
            price: 4500,
            duration: 8,
            startDate: "2024-11-15",
            maxParticipants: 16,
            rating: 4.8,
            difficulty: "easy",
            categories: ["cultural", "luxury"],
            featured: true
        },
        {
            id: 2,
            title: "Aventure dans le Désert du Sahara",
            image: "https://images.unsplash.com/photo-1731355775971-222e762d8887",
            imageAlt: "Caravane de chameaux traversant les dunes dorées du désert du Sahara au lever du soleil",
            description: "Vivez une expérience inoubliable dans les dunes de Merzouga. Randonnée à dos de chameau, nuit sous les étoiles dans un camp berbère traditionnel, et découverte de la culture nomade du désert.",
            destination: "Merzouga, Erg Chebbi",
            region: "sahara",
            price: 3200,
            duration: 4,
            startDate: "2024-11-20",
            maxParticipants: 12,
            rating: 4.9,
            difficulty: "moderate",
            categories: ["adventure", "nature"],
            featured: true
        },
        {
            id: 3,
            title: "Trekking dans l\'Atlas",
            image: "https://images.unsplash.com/photo-1727543326006-981a80b341c5",
            imageAlt: "Sentier de montagne serpentant à travers les pics enneigés de l'Atlas avec des randonneurs au loin",
            description: "Partez à l'assaut des sommets de l'Atlas marocain. Randonnées dans des paysages époustouflants, rencontres avec les communautés berbères et ascension du Toubkal, le plus haut sommet d'Afrique du Nord.",
            destination: "Imlil, Toubkal",
            region: "atlas",
            price: 2800,
            duration: 6,
            startDate: "2024-12-01",
            maxParticipants: 8,
            rating: 4.7,
            difficulty: "challenging",
            categories: ["adventure", "nature"],
            discount: 15
        },
        {
            id: 4,
            title: "Charme de la Côte Atlantique",
            image: "https://images.unsplash.com/photo-1612974572010-aa7b9974085e",
            imageAlt: "Port coloré d\'Essaouira avec ses bateaux de pêche bleus et blancs et ses remparts historiques",
            description: "Explorez la beauté sauvage de la côte atlantique marocaine. D'Essaouira à Agadir, découvrez des plages préservées, des villages de pêcheurs authentiques et une gastronomie maritime exceptionnelle.",
            destination: "Essaouira, Agadir",
            region: "coast",
            price: 3800,
            duration: 5,
            startDate: "2024-11-25",
            maxParticipants: 14,
            rating: 4.6,
            difficulty: "easy",
            categories: ["nature", "culinary"]
        },
        {
            id: 5,
            title: "Perles du Rif Marocain",
            image: "https://images.unsplash.com/photo-1731777054486-0263d28a4847",
            imageAlt: "Maisons bleues et blanches de Chefchaouen nichées dans les montagnes du Rif sous un ciel azur",
            description: "Découvrez la ville bleue de Chefchaouen et les merveilles du Rif. Architecture unique, artisanat local, randonnées dans des paysages montagneux verdoyants et hospitalité berbère légendaire.",
            destination: "Chefchaouen, Tétouan",
            region: "rif",
            price: 2400,
            duration: 3,
            startDate: "2024-12-05",
            maxParticipants: 10,
            rating: 4.5,
            difficulty: "easy",
            categories: ["cultural", "photography"]
        },
        {
            id: 6,
            title: "Expédition Sud Marocain",
            image: "https://images.unsplash.com/photo-1673500381385-0d68d8724519",
            imageAlt: "Oasis verdoyante avec palmiers dattiers entourée de montagnes arides dans le sud du Maroc",
            description: "Voyage d'exception dans le Sud marocain authentique. Oasis de Skoura, vallée des Roses, gorges du Dadès et rencontres avec les communautés locales dans un cadre naturel préservé.",
            destination: "Ouarzazate, Skoura",
            region: "south",
            price: 4200,
            duration: 7,
            startDate: "2024-12-10",
            maxParticipants: 12,
            rating: 4.8,
            difficulty: "moderate",
            categories: ["nature", "cultural", "photography"]
        },
        {
            id: 7,
            title: "Luxe et Tradition à Marrakech",
            image: "https://images.unsplash.com/photo-1623867370819-04d50fb617b6",
            imageAlt: "Riad luxueux avec piscine turquoise entouré d\'arcades traditionnelles et de jardins exotiques",
            description: "Séjour de prestige dans la ville rouge. Riads de luxe, spas traditionnels, gastronomie raffinée et découverte privée des trésors de Marrakech avec guide expert.",
            destination: "Marrakech",
            region: "imperial",
            price: 6500,
            duration: 4,
            startDate: "2024-11-30",
            maxParticipants: 6,
            rating: 4.9,
            difficulty: "easy",
            categories: ["luxury", "cultural"]
        },
        {
            id: 8,
            title: "Aventure Familiale au Maroc",
            image: "https://images.unsplash.com/photo-1567551092104-fef11fadda78",
            imageAlt: "Famille avec enfants montant à dos de chameau dans le désert avec guide berbère souriant",
            description: "Voyage spécialement conçu pour les familles. Activités adaptées aux enfants, hébergements familiaux, découverte ludique de la culture marocaine et aventures douces dans le désert.",
            destination: "Marrakech, Ouarzazate",
            region: "imperial",
            price: 3600,
            duration: 6,
            startDate: "2024-12-15",
            maxParticipants: 20,
            rating: 4.7,
            difficulty: "easy",
            categories: ["family", "cultural"]
        }];


    // Filter and sort trips
    useEffect(() => {
        let filtered = [...mockTrips];

        // Apply filters
        if (filters?.search) {
            filtered = filtered?.filter((trip) =>
                trip?.title?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                trip?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                trip?.destination?.toLowerCase()?.includes(filters?.search?.toLowerCase())
            );
        }

        if (filters?.region) {
            filtered = filtered?.filter((trip) => trip?.region === filters?.region);
        }

        if (filters?.priceRange?.min) {
            filtered = filtered?.filter((trip) => trip?.price >= parseInt(filters?.priceRange?.min));
        }

        if (filters?.priceRange?.max) {
            filtered = filtered?.filter((trip) => trip?.price <= parseInt(filters?.priceRange?.max));
        }

        if (filters?.duration) {
            const [min, max] = filters?.duration?.includes('+') ?
                [parseInt(filters?.duration), Infinity] :
                filters?.duration?.split('-')?.map((n) => parseInt(n));

            filtered = filtered?.filter((trip) => {
                if (max === undefined) return trip?.duration >= min;
                return trip?.duration >= min && trip?.duration <= max;
            });
        }

        if (filters?.difficulty) {
            filtered = filtered?.filter((trip) => trip?.difficulty === filters?.difficulty);
        }

        if (filters?.categories?.length > 0) {
            filtered = filtered?.filter((trip) =>
                filters?.categories?.some((category) => trip?.categories?.includes(category))
            );
        }

        // Apply sorting
        filtered?.sort((a, b) => {
            let aValue = a?.[sortBy];
            let bValue = b?.[sortBy];

            if (sortBy === 'price' || sortBy === 'duration' || sortBy === 'rating') {
                aValue = parseFloat(aValue);
                bValue = parseFloat(bValue);
            }

            if (sortBy === 'startDate') {
                aValue = new Date(aValue);
                bValue = new Date(bValue);
            }

            if (sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

        setFilteredTrips(filtered);
    }, [filters, sortBy, sortOrder]);

    // Update URL params
    useEffect(() => {
        const params = new URLSearchParams();

        if (filters?.search) params?.set('search', filters?.search);
        if (filters?.region) params?.set('region', filters?.region);
        if (filters?.priceRange?.min) params?.set('minPrice', filters?.priceRange?.min);
        if (filters?.priceRange?.max) params?.set('maxPrice', filters?.priceRange?.max);
        if (filters?.duration) params?.set('duration', filters?.duration);
        if (filters?.startDate) params?.set('startDate', filters?.startDate);
        if (filters?.endDate) params?.set('endDate', filters?.endDate);
        if (filters?.difficulty) params?.set('difficulty', filters?.difficulty);
        if (filters?.categories?.length > 0) params?.set('categories', filters?.categories?.join(','));
        if (sortBy !== 'popularity') params?.set('sortBy', sortBy);
        if (sortOrder !== 'desc') params?.set('sortOrder', sortOrder);

        setSearchParams(params);
    }, [filters, sortBy, sortOrder, setSearchParams]);

    const handleLogin = async (credentials) => {
        // Mock login - check credentials
        if (credentials?.email === 'admin@tourimaroc.com' && credentials?.password === 'admin123') {
            setIsAuthenticated(true);
            setUserRole('admin');
        } else if (credentials?.email === 'user@example.com' && credentials?.password === 'user123') {
            setIsAuthenticated(true);
            setUserRole('user');
        } else {
            throw new Error('Email ou mot de passe incorrect. Utilisez admin@tourimaroc.com/admin123 ou user@example.com/user123');
        }
    };

    const handleRegister = async (userData) => {
        // Mock registration
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsAuthenticated(true);
        setUserRole('user');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserRole('user');
    };

    const handleFiltersChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleApplyFilters = (newFilters) => {
        setIsLoading(true);
        setFilters(newFilters);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsFilterCollapsed(true);
        }, 500);
    };

    const handleResetFilters = () => {
        const resetFilters = {
            search: '',
            region: '',
            priceRange: { min: '', max: '' },
            duration: '',
            startDate: '',
            endDate: '',
            difficulty: '',
            categories: []
        };
        setFilters(resetFilters);
    };

    const handleSortChange = (newSortBy, newSortOrder) => {
        setSortBy(newSortBy);
        setSortOrder(newSortOrder);
    };

    const handleQuickBook = (trip) => {
        setSelectedTrip(trip);
        setShowQuickBookModal(true);
    };

    const handleBookingComplete = (booking) => {
        setBookingData(booking);
        setShowBookingConfirmation(true);
    };

    return (
        <div className="min-h-screen bg-background">
            <NavigationBar
                isAuthenticated={isAuthenticated}
                userRole={userRole}
                onAuthClick={() => setShowAuthModal(true)}
                onLogout={handleLogout} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Header */}
                <div className="mb-8">
                    <div className="flex items-center space-x-2 text-sm font-caption text-muted-foreground mb-2">
                        <span>Accueil</span>
                        <Icon name="ChevronRight" size={14} />
                        <span className="text-card-foreground">Voyages</span>
                    </div>
                    <h1 className="text-3xl font-heading font-bold text-card-foreground mb-2">
                        Découvrez nos voyages au Maroc
                    </h1>
                    <p className="text-muted-foreground font-caption max-w-2xl">
                        Explorez la beauté et la diversité du Maroc à travers nos voyages organisés.
                        Des villes impériales aux dunes du Sahara, vivez des expériences inoubliables.
                    </p>
                </div>

                {/* Mobile Filter Toggle */}
                <div className="md:hidden mb-6">
                    <Button
                        variant="outline"
                        onClick={() => setIsFilterCollapsed(!isFilterCollapsed)}
                        iconName="Filter"
                        iconPosition="left"
                        iconSize={16}
                        fullWidth>

                        Filtres {filters && Object.values(filters)?.some((v) => v && (Array.isArray(v) ? v?.length > 0 : true)) && '(actifs)'}
                    </Button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar - Desktop */}
                    <div className="hidden md:block lg:w-80 flex-shrink-0">
                        <div className="sticky top-24">
                            <FilterPanel
                                filters={filters}
                                onFiltersChange={handleFiltersChange}
                                onApplyFilters={handleApplyFilters}
                                onResetFilters={handleResetFilters}
                                onToggleCollapse={() => {}} />

                        </div>
                    </div>

                    {/* Mobile Filters */}
                    <div className="md:hidden">
                        <FilterPanel
                            filters={filters}
                            onFiltersChange={handleFiltersChange}
                            onApplyFilters={handleApplyFilters}
                            onResetFilters={handleResetFilters}
                            isCollapsed={isFilterCollapsed}
                            onToggleCollapse={() => setIsFilterCollapsed(!isFilterCollapsed)} />

                    </div>

                    {/* Main Content */}
                    <div className="flex-1 space-y-6">
                        {/* Sort Controls */}
                        <SortControls
                            sortBy={sortBy}
                            sortOrder={sortOrder}
                            onSortChange={handleSortChange}
                            viewMode={viewMode}
                            onViewModeChange={setViewMode}
                            resultsCount={filteredTrips?.length}
                            isLoading={isLoading} />


                        {/* Trip Grid */}
                        <TripGrid
                            trips={filteredTrips}
                            viewMode={viewMode}
                            isLoading={isLoading}
                            onQuickBook={handleQuickBook}
                            onLoadMore={() => {}} />

                    </div>
                </div>
            </main>
            {/* Modals */}
            <AuthenticationModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                onLogin={handleLogin}
                onRegister={handleRegister} />

            <QuickBookModal
                isOpen={showQuickBookModal}
                onClose={() => setShowQuickBookModal(false)}
                trip={selectedTrip}
                onBookingComplete={handleBookingComplete} />

            <BookingConfirmationModal
                isOpen={showBookingConfirmation}
                onClose={() => setShowBookingConfirmation(false)}
                bookingData={bookingData} />

        </div>);

};

export default TripListings;
