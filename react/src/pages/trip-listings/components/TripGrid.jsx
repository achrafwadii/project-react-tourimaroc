import React from 'react';
import TripCard from './TripCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TripGrid = ({
                      trips = [],
                      viewMode = 'grid',
                      isLoading = false,
                      onQuickBook,
                      onLoadMore,
                      hasMore = false
                  }) => {
    if (isLoading && trips?.length === 0) {
        return (
            <div className="space-y-6">
                {/* Loading skeleton */}
                <div className={`grid gap-6 ${
                    viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :'grid-cols-1'
                }`}>
                    {Array.from({ length: 6 })?.map((_, index) => (
                        <div key={index} className="bg-card rounded-lg border border-border shadow-warm overflow-hidden animate-pulse">
                            <div className="h-48 bg-muted"></div>
                            <div className="p-4 space-y-3">
                                <div className="h-4 bg-muted rounded w-3/4"></div>
                                <div className="h-3 bg-muted rounded w-1/2"></div>
                                <div className="space-y-2">
                                    <div className="h-3 bg-muted rounded"></div>
                                    <div className="h-3 bg-muted rounded w-5/6"></div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-8 bg-muted rounded flex-1"></div>
                                    <div className="h-8 bg-muted rounded flex-1"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (trips?.length === 0 && !isLoading) {
        return (
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Search" size={24} className="text-muted-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-card-foreground text-lg mb-2">
                    Aucun voyage trouvé
                </h3>
                <p className="text-muted-foreground font-caption mb-6 max-w-md mx-auto">
                    Aucun voyage ne correspond à vos critères de recherche. Essayez de modifier vos filtres ou explorez d'autres destinations.
                </p>
                <Button
                    variant="outline"
                    onClick={() => window.location?.reload()}
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={16}
                >
                    Réinitialiser les filtres
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Trip Grid */}
            <div className={`grid gap-6 ${
                viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :'grid-cols-1 max-w-4xl mx-auto'
            }`}>
                {trips?.map((trip) => (
                    <TripCard
                        key={trip?.id}
                        trip={trip}
                        onQuickBook={onQuickBook}
                        viewMode={viewMode}
                    />
                ))}
            </div>
            {/* Loading more indicator */}
            {isLoading && trips?.length > 0 && (
                <div className="flex justify-center py-8">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <span className="font-caption">Chargement de plus de voyages...</span>
                    </div>
                </div>
            )}
            {/* Load More Button */}
            {hasMore && !isLoading && (
                <div className="flex justify-center py-8">
                    <Button
                        variant="outline"
                        onClick={onLoadMore}
                        iconName="ChevronDown"
                        iconPosition="right"
                        iconSize={16}
                    >
                        Voir plus de voyages
                    </Button>
                </div>
            )}
            {/* End of results indicator */}
            {!hasMore && trips?.length > 0 && !isLoading && (
                <div className="text-center py-8 border-t border-border">
                    <p className="text-sm text-muted-foreground font-caption">
                        Vous avez vu tous les voyages disponibles
                    </p>
                </div>
            )}
        </div>
    );
};

export default TripGrid;
