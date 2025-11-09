import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TripCard from './TripCard';
import Button from '../../../components/ui/Button';


const FeaturedTripsSection = () => {
    const navigate = useNavigate();
    const [featuredTrips, setFeaturedTrips] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Mock data for featured trips
    const mockTrips = [
        {
            id: 1,
            title: "Circuit des Villes Impériales",
            destination: "Marrakech - Fès - Meknès - Rabat",
            description: "Découvrez l\'histoire fascinante du Maroc à travers ses quatre villes impériales. Un voyage culturel exceptionnel qui vous mènera des souks animés de Marrakech aux médinas historiques de Fès.",
            image: "https://images.unsplash.com/photo-1558477280-b16731651f21",
            imageAlt: "Vue panoramique de la médina de Fès avec ses toits en terre cuite et minarets au coucher du soleil",
            price: 4500,
            duration: "8 jours / 7 nuits",
            difficulty: "easy",
            maxGuests: 16,
            rating: 4.8,
            reviewCount: 124,
            category: "Culturel",
            isPopular: true,
            isNew: false
        },
        {
            id: 2,
            title: "Aventure dans le Sahara",
            destination: "Merzouga - Erg Chebbi",
            description: "Vivez une expérience inoubliable dans les dunes dorées du Sahara. Randonnée à dos de chameau, nuit sous les étoiles et découverte de la culture nomade berbère.",
            image: "https://images.unsplash.com/photo-1697024716244-02f3860c3126",
            imageAlt: "Caravane de chameaux traversant les dunes dorées du désert du Sahara au coucher du soleil",
            price: 3200,
            duration: "4 jours / 3 nuits",
            difficulty: "moderate",
            maxGuests: 12,
            rating: 4.9,
            reviewCount: 89,
            category: "Aventure",
            isPopular: true,
            isNew: false
        },
        {
            id: 3,
            title: "Randonnée dans l'Atlas",
            destination: "Haut Atlas - Toubkal",
            description: "Conquérez le plus haut sommet d\'Afrique du Nord. Une aventure exceptionnelle à travers les villages berbères et les paysages montagneux spectaculaires de l\'Atlas.",
            image: "https://images.unsplash.com/photo-1627689626744-2945f3df07b0",
            imageAlt: "Sentier de montagne dans le Haut Atlas avec vue sur les sommets enneigés et vallées verdoyantes",
            price: 2800,
            duration: "6 jours / 5 nuits",
            difficulty: "challenging",
            maxGuests: 8,
            rating: 4.7,
            reviewCount: 67,
            category: "Randonnée",
            isPopular: false,
            isNew: true
        },
        {
            id: 4,
            title: "Perle Bleue de Chefchaouen",
            destination: "Chefchaouen - Rif",
            description: "Explorez la ville bleue nichée dans les montagnes du Rif. Découvrez ses ruelles pittoresques, son artisanat local et ses paysages montagneux enchanteurs.",
            image: "https://images.unsplash.com/photo-1592151365082-14ce084c1a8b",
            imageAlt: "Ruelle étroite aux murs bleus caractéristiques de Chefchaouen avec escaliers et portes colorées",
            price: 1900,
            duration: "3 jours / 2 nuits",
            difficulty: "easy",
            maxGuests: 14,
            rating: 4.6,
            reviewCount: 156,
            category: "Culturel",
            isPopular: false,
            isNew: false
        },
        {
            id: 5,
            title: "Côte Atlantique et Essaouira",
            destination: "Essaouira - Casablanca",
            description: "Découvrez la magie de la côte atlantique marocaine. Entre médina fortifiée d'Essaouira et modernité de Casablanca, un voyage entre tradition et contemporain.",
            image: "https://images.unsplash.com/photo-1670673176111-15529e731a20",
            imageAlt: "Port d\'Essaouira avec bateaux de pêche bleus et remparts historiques face à l\'océan Atlantique",
            price: 2400,
            duration: "5 jours / 4 nuits",
            difficulty: "easy",
            maxGuests: 18,
            rating: 4.5,
            reviewCount: 98,
            category: "Côtier",
            isPopular: false,
            isNew: true
        },
        {
            id: 6,
            title: "Circuit Gastronomique",
            destination: "Marrakech - Fès",
            description: "Un voyage culinaire à travers les saveurs authentiques du Maroc. Cours de cuisine, visite des marchés locaux et dégustation dans les meilleurs restaurants traditionnels.",
            image: "https://images.unsplash.com/photo-1697754670540-7b0e5b52f38e",
            imageAlt: "Plat traditionnel marocain de tajine aux légumes colorés servi dans un restaurant authentique",
            price: 3600,
            duration: "7 jours / 6 nuits",
            difficulty: "easy",
            maxGuests: 10,
            rating: 4.8,
            reviewCount: 73,
            category: "Culinaire",
            isPopular: true,
            isNew: true
        }];


    useEffect(() => {
        // Simulate API call
        const loadFeaturedTrips = async () => {
            setIsLoading(true);
            // Simulate network delay
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setFeaturedTrips(mockTrips);
            setIsLoading(false);
        };

        loadFeaturedTrips();
    }, []);

    const handleViewAllTrips = () => {
        navigate('/trip-listings');
    };

    if (isLoading) {
        return (
            <section className="py-12 lg:py-16 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="h-8 bg-muted rounded w-64 mx-auto mb-4 animate-pulse" />
                        <div className="h-4 bg-muted rounded w-96 mx-auto animate-pulse" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)]?.map((_, index) =>
                            <div key={index} className="bg-card rounded-lg shadow-warm border border-border overflow-hidden">
                                <div className="h-48 bg-muted animate-pulse" />
                                <div className="p-4 space-y-3">
                                    <div className="h-4 bg-muted rounded animate-pulse" />
                                    <div className="h-3 bg-muted rounded w-3/4 animate-pulse" />
                                    <div className="h-3 bg-muted rounded animate-pulse" />
                                    <div className="h-8 bg-muted rounded animate-pulse" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>);

    }

    return (
        <section className="py-12 lg:py-16 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
                        Voyages à la une
                    </h2>
                    <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
                        Découvrez notre sélection de voyages exceptionnels, soigneusement choisis pour vous offrir
                        les meilleures expériences du Maroc
                    </p>
                </div>

                {/* Featured Trips Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {featuredTrips?.map((trip) =>
                        <TripCard key={trip?.id} trip={trip} />
                    )}
                </div>

                {/* View All Button */}
                <div className="text-center">
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={handleViewAllTrips}
                        iconName="ArrowRight"
                        iconPosition="right"
                        iconSize={20}
                        className="px-8">

                        Voir tous les voyages
                    </Button>
                </div>

                {/* Statistics */}
                <div className="mt-16 bg-muted rounded-lg p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div>
                            <div className="text-3xl font-heading font-bold text-primary mb-2">500+</div>
                            <div className="text-sm font-caption text-muted-foreground">Voyages disponibles</div>
                        </div>
                        <div>
                            <div className="text-3xl font-heading font-bold text-primary mb-2">15K+</div>
                            <div className="text-sm font-caption text-muted-foreground">Voyageurs satisfaits</div>
                        </div>
                        <div>
                            <div className="text-3xl font-heading font-bold text-primary mb-2">4.8/5</div>
                            <div className="text-sm font-caption text-muted-foreground">Note moyenne</div>
                        </div>
                        <div>
                            <div className="text-3xl font-heading font-bold text-primary mb-2">24/7</div>
                            <div className="text-sm font-caption text-muted-foreground">Support disponible</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>);

};

export default FeaturedTripsSection;
