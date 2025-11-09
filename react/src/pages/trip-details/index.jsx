import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import AuthenticationModal from '../../components/ui/AuthenticationModal';
import ImageGallery from './components/ImageGallery';
import TripInformation from './components/TripInformation';
import BookingPanel from './components/BookingPanel';
import ReviewsSection from './components/ReviewsSection';
import PackingList from './components/PackingList';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TripDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState('user');
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);

    // Mock trip data
    const mockTrip = {
        id: 1,
        title: "Découverte du Désert du Sahara - Circuit 7 jours",
        description: `Partez à la découverte du majestueux désert du Sahara lors de ce circuit exceptionnel de 7 jours. Vous traverserez des paysages à couper le souffle, des dunes dorées aux oasis verdoyantes, en passant par les villages berbères authentiques.\n\nCette aventure unique vous permettra de vivre une expérience inoubliable au cœur du plus grand désert chaud du monde. Vous dormirez sous les étoiles dans un campement traditionnel, monterez à dos de chameau au coucher du soleil, et découvrirez la culture nomade séculaire.\n\nNotre équipe expérimentée vous accompagnera tout au long de ce voyage, garantissant votre sécurité et votre confort dans cet environnement extraordinaire.`,
        destination: "Désert du Sahara, Maroc",
        price: 2850,
        currency: "MAD",
        duration: "7 jours / 6 nuits",
        difficulty: "Modéré",
        groupSize: "4-12 personnes",
        maxGroupSize: 12,
        meetingPoint: "Hôtel Atlas Asni, Avenue Mohammed V, Marrakech 40000",
        cancellationPolicy: `Annulation gratuite jusqu'à 14 jours avant le départ.\nEntre 14 et 7 jours : remboursement de 50%\nMoins de 7 jours : aucun remboursement\n\nEn cas de conditions météorologiques extrêmes, le voyage peut être reporté ou annulé avec remboursement intégral.`,
        images: [
            {
                url: "https://images.unsplash.com/photo-1697024716244-02f3860c3126",
                alt: "Vast golden sand dunes of Sahara Desert with camel caravan silhouetted against orange sunset sky"
            },
            {
                url: "https://images.unsplash.com/photo-1663687755711-701b3bf9bf37",
                alt: "Traditional Berber camp with colorful tents arranged in circle around campfire under starry night sky"
            },
            {
                url: "https://images.unsplash.com/photo-1731169243668-73e9e968e363",
                alt: "Group of tourists riding camels in single file across rippled sand dunes during golden hour"
            },
            {
                url: "https://images.unsplash.com/photo-1624048818154-7c4df1a52016",
                alt: "Panoramic view of endless Sahara Desert landscape with dramatic rock formations and distant mountains"
            }],

        availableDates: [
            { date: "2024-12-15", available: true },
            { date: "2024-12-22", available: true },
            { date: "2025-01-05", available: false },
            { date: "2025-01-12", available: true },
            { date: "2025-01-19", available: true },
            { date: "2025-02-02", available: true },
            { date: "2025-02-16", available: true }],

        included: [
            "Transport en 4x4 climatisé",
            "Guide berbère expérimenté",
            "Hébergement en campement traditionnel",
            "Tous les repas (petit-déjeuner, déjeuner, dîner)",
            "Balade à dos de chameau au coucher du soleil",
            "Nuit sous les étoiles dans le désert",
            "Visite des villages berbères",
            "Eau minérale illimitée",
            "Assurance voyage complète"],

        itinerary: [
            {
                day: 1,
                title: "Départ de Marrakech vers Ouarzazate",
                description: "Départ matinal de Marrakech. Traversée du Haut Atlas par le col du Tizi n'Tichka (2260m). Visite de la Kasbah Ait Ben Haddou, classée UNESCO. Arrivée à Ouarzazate, la 'Porte du Désert'.",
                activities: [
                    "Traversée du col du Tizi n\'Tichka",
                    "Visite de la Kasbah Ait Ben Haddou",
                    "Découverte des studios de cinéma d\'Ouarzazate"]

            },
            {
                day: 2,
                title: "Ouarzazate - Vallée du Dadès",
                description: "Route vers la Vallée des Roses et la Vallée du Dadès. Découverte des gorges spectaculaires et des formations rocheuses uniques. Nuit dans un riad traditionnel.",
                activities: [
                    "Visite de la Vallée des Roses",
                    "Exploration des Gorges du Dadès",
                    "Rencontre avec les habitants locaux"]

            },
            {
                day: 3,
                title: "Dadès - Gorges du Todra - Merzouga",
                description: "Continuation vers les impressionnantes Gorges du Todra. Route vers Merzouga, porte d'entrée du désert du Sahara. Premier contact avec les dunes de l'Erg Chebbi.",
                activities: [
                    "Randonnée dans les Gorges du Todra",
                    "Découverte du village de Merzouga",
                    "Préparation pour l\'aventure désertique"]

            },
            {
                day: 4,
                title: "Journée complète dans le Sahara",
                description: "Journée magique dans le désert. Balade à dos de chameau au coucher du soleil. Installation au campement berbère. Dîner traditionnel et nuit sous les étoiles.",
                activities: [
                    "Balade à dos de chameau (1h30)",
                    "Coucher de soleil sur les dunes",
                    "Dîner berbère autour du feu",
                    "Nuit sous les étoiles"]

            },
            {
                day: 5,
                title: "Lever de soleil - Rissani - Erfoud",
                description: "Lever de soleil exceptionnel sur les dunes. Retour à Merzouga. Visite du marché traditionnel de Rissani et des ateliers de fossiles d\'Erfoud.",
                activities: [
                    "Lever de soleil sur les dunes",
                    "Visite du marché de Rissani",
                    "Découverte des fossiles d\'Erfoud"]

            },
            {
                day: 6,
                title: "Erfoud - Vallée du Ziz - Midelt",
                description: "Route à travers la magnifique Vallée du Ziz avec ses palmeraies. Traversée du Moyen Atlas vers Midelt, ville des pommes.",
                activities: [
                    "Panorama sur la Vallée du Ziz",
                    "Traversée du Moyen Atlas",
                    "Découverte de Midelt"]

            },
            {
                day: 7,
                title: "Midelt - Ifrane - Marrakech",
                description: "Dernière étape du voyage. Passage par Ifrane, la 'Suisse du Maroc'. Retour à Marrakech en fin d'après-midi avec des souvenirs inoubliables.",
                activities: [
                    "Visite d\'Ifrane", "Traversée de la forêt de cèdres", "Arrivée à Marrakech"]

            }]

    };

    const mockReviews = [
        {
            userName: "Marie Dubois",
            rating: 5,
            comment: "Voyage absolument magique ! L'équipe était fantastique, les paysages à couper le souffle. La nuit dans le désert restera gravée dans ma mémoire pour toujours. Je recommande vivement cette expérience unique.",
            date: "2024-10-15",
            tripDate: "2024-09-20"
        },
        {
            userName: "Ahmed El Mansouri",
            rating: 5,
            comment: "En tant que Marocain, j'ai découvert mon propre pays sous un nouvel angle. Le guide berbère était exceptionnel, très cultivé et passionné. L'organisation était parfaite du début à la fin.",
            date: "2024-10-08",
            tripDate: "2024-09-10"
        },
        {
            userName: "Sophie Martin",
            rating: 4,
            comment: "Très belle expérience ! Quelques petits désagréments avec la météo mais l\'équipe s\'est bien adaptée. Les repas étaient délicieux et l\'hébergement confortable. À refaire !",
            date: "2024-09-25",
            tripDate: "2024-08-30"
        },
        {
            userName: "Jean-Pierre Rousseau",
            rating: 5,
            comment: "Voyage de rêve pour mes 60 ans ! Malgré mon âge, tout était parfaitement organisé. Les guides étaient aux petits soins. Le lever de soleil sur les dunes... indescriptible !",
            date: "2024-09-18",
            tripDate: "2024-08-15"
        },
        {
            userName: "Fatima Benali",
            rating: 4,
            comment: "Excellente découverte du Sahara. J\'ai particulièrement apprécié les échanges avec les familles berbères. Seul bémol : j\'aurais aimé plus de temps libre dans certains lieux.",
            date: "2024-09-10",
            tripDate: "2024-08-05"
        }];


    const mockPackingList = [
        {
            name: "Passeport valide",
            category: "Documents",
            importance: "Essentiel",
            description: "Valide au moins 6 mois après le retour"
        },
        {
            name: "Copies des documents",
            category: "Documents",
            importance: "Essentiel",
            description: "Photocopies séparées des documents importants"
        },
        {
            name: "Assurance voyage",
            category: "Documents",
            importance: "Recommandé",
            description: "Couverture médicale et rapatriement"
        },
        {
            name: "Vêtements légers",
            category: "Vêtements",
            importance: "Essentiel",
            description: "Coton ou lin pour la journée"
        },
        {
            name: "Vêtements chauds",
            category: "Vêtements",
            importance: "Essentiel",
            description: "Pour les nuits fraîches dans le désert"
        },
        {
            name: "Chaussures de marche",
            category: "Vêtements",
            importance: "Essentiel",
            description: "Confortables et fermées"
        },
        {
            name: "Sandales",
            category: "Vêtements",
            importance: "Recommandé",
            description: "Pour le campement et la détente"
        },
        {
            name: "Chapeau ou casquette",
            category: "Accessoires",
            importance: "Essentiel",
            description: "Protection solaire indispensable"
        },
        {
            name: "Lunettes de soleil",
            category: "Accessoires",
            importance: "Essentiel",
            description: "Protection UV élevée"
        },
        {
            name: "Crème solaire SPF 50+",
            category: "Santé",
            importance: "Essentiel",
            description: "Protection maximale contre le soleil du désert"
        },
        {
            name: "Trousse de premiers secours",
            category: "Santé",
            importance: "Recommandé",
            description: "Médicaments personnels et de base"
        },
        {
            name: "Appareil photo",
            category: "Électronique",
            importance: "Optionnel",
            description: "Pour immortaliser les moments magiques"
        },
        {
            name: "Batterie portable",
            category: "Électronique",
            importance: "Recommandé",
            description: "Accès limité à l\'électricité dans le désert"
        },
        {
            name: "Lampe frontale",
            category: "Équipement",
            importance: "Recommandé",
            description: "Utile pour les déplacements nocturnes"
        },
        {
            name: "Sac à dos de jour",
            category: "Équipement",
            importance: "Recommandé",
            description: "Pour les excursions et randonnées"
        }];


    useEffect(() => {
        // Simulate API call to fetch trip details
        const fetchTripDetails = async () => {
            setLoading(true);
            try {
                // Simulate network delay
                await new Promise((resolve) => setTimeout(resolve, 1000));
                setTrip(mockTrip);
            } catch (error) {
                console.error('Error fetching trip details:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTripDetails();
    }, [id]);

    useEffect(() => {
        // Check authentication status
        const authStatus = localStorage.getItem('isAuthenticated') === 'true';
        const role = localStorage.getItem('userRole') || 'user';
        setIsAuthenticated(authStatus);
        setUserRole(role);
    }, []);

    const handleAuthClick = () => {
        setIsAuthModalOpen(true);
    };

    const handleLogin = async (credentials) => {
        // Mock login logic
        if (credentials?.email === "admin@tourimaroc.ma" && credentials?.password === "admin123") {
            setIsAuthenticated(true);
            setUserRole('admin');
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userRole', 'admin');
            localStorage.setItem('userEmail', credentials?.email);
        } else if (credentials?.email === "user@example.com" && credentials?.password === "user123") {
            setIsAuthenticated(true);
            setUserRole('user');
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userRole', 'user');
            localStorage.setItem('userEmail', credentials?.email);
        } else {
            throw new Error('Email ou mot de passe incorrect. Utilisez admin@tourimaroc.ma/admin123 ou user@example.com/user123');
        }
    };

    const handleRegister = async (userData) => {
        // Mock registration logic
        setIsAuthenticated(true);
        setUserRole('user');
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', 'user');
        localStorage.setItem('userEmail', userData?.email);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserRole('user');
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userEmail');
    };

    const handleBackToListings = () => {
        navigate('/trip-listings');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background">
                <NavigationBar
                    isAuthenticated={isAuthenticated}
                    userRole={userRole}
                    onAuthClick={handleAuthClick}
                    onLogout={handleLogout} />

                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-muted-foreground font-caption">Chargement des détails du voyage...</p>
                    </div>
                </div>
            </div>);

    }

    if (!trip) {
        return (
            <div className="min-h-screen bg-background">
                <NavigationBar
                    isAuthenticated={isAuthenticated}
                    userRole={userRole}
                    onAuthClick={handleAuthClick}
                    onLogout={handleLogout} />

                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <Icon name="AlertCircle" size={48} className="text-error mx-auto mb-4" />
                        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
                            Voyage non trouvé
                        </h2>
                        <p className="text-muted-foreground font-caption mb-6">
                            Le voyage que vous recherchez n'existe pas ou n'est plus disponible.
                        </p>
                        <Button
                            variant="default"
                            onClick={handleBackToListings}
                            iconName="ArrowLeft"
                            iconPosition="left"
                            iconSize={16}>

                            Retour aux voyages
                        </Button>
                    </div>
                </div>
            </div>);

    }

    const averageRating = mockReviews?.reduce((sum, review) => sum + review?.rating, 0) / mockReviews?.length;

    return (
        <div className="min-h-screen bg-background">
            <NavigationBar
                isAuthenticated={isAuthenticated}
                userRole={userRole}
                onAuthClick={handleAuthClick}
                onLogout={handleLogout} />

            {/* Breadcrumb */}
            <div className="bg-muted border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center space-x-2 text-sm font-caption">
                        <button
                            onClick={() => navigate('/home-page')}
                            className="text-muted-foreground hover:text-foreground animate-smooth">

                            Accueil
                        </button>
                        <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
                        <button
                            onClick={handleBackToListings}
                            className="text-muted-foreground hover:text-foreground animate-smooth">

                            Voyages
                        </button>
                        <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
                        <span className="text-foreground">Détails du voyage</span>
                    </div>
                </div>
            </div>
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Trip Details */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Gallery */}
                        <ImageGallery images={trip?.images} />

                        {/* Trip Information */}
                        <TripInformation trip={trip} />

                        {/* Reviews Section */}
                        <ReviewsSection
                            reviews={mockReviews}
                            averageRating={averageRating}
                            totalReviews={mockReviews?.length} />


                        {/* Packing List */}
                        <PackingList
                            packingItems={mockPackingList}
                            tripType="desert" />

                    </div>

                    {/* Right Column - Booking Panel */}
                    <div className="lg:col-span-1">
                        <BookingPanel trip={trip} />
                    </div>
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

export default TripDetailsPage;
