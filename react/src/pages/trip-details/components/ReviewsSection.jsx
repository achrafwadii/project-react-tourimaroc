import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReviewsSection = ({ reviews = [], averageRating = 0, totalReviews = 0 }) => {
    const [showAllReviews, setShowAllReviews] = useState(false);
    const displayedReviews = showAllReviews ? reviews : reviews?.slice(0, 3);

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Icon
                key={index}
                name={index < rating ? "Star" : "Star"}
                size={16}
                className={index < rating ? "text-warning fill-current" : "text-muted-foreground"}
            />
        ));
    };

    const formatDate = (dateString) => {
        return new Date(dateString)?.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (!reviews || reviews?.length === 0) {
        return (
            <div className="bg-muted rounded-lg p-8 text-center">
                <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-foreground mb-2">
                    Aucun avis pour le moment
                </h3>
                <p className="text-muted-foreground font-caption">
                    Soyez le premier à partager votre expérience !
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Reviews Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-semibold text-foreground">
                    Avis des voyageurs
                </h2>
                <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                        {renderStars(Math.round(averageRating))}
                    </div>
                    <span className="font-body font-semibold text-foreground">
            {averageRating?.toFixed(1)}
          </span>
                    <span className="text-muted-foreground font-caption">
            ({totalReviews} avis)
          </span>
                </div>
            </div>
            {/* Rating Breakdown */}
            <div className="bg-muted rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                        <div className="text-3xl font-heading font-bold text-primary mb-1">
                            {averageRating?.toFixed(1)}
                        </div>
                        <div className="flex items-center justify-center space-x-1 mb-2">
                            {renderStars(Math.round(averageRating))}
                        </div>
                        <p className="text-sm text-muted-foreground font-caption">
                            Basé sur {totalReviews} avis
                        </p>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        {[5, 4, 3, 2, 1]?.map((stars) => {
                            const count = reviews?.filter(review => review?.rating === stars)?.length;
                            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;

                            return (
                                <div key={stars} className="flex items-center space-x-3">
                  <span className="text-sm font-caption text-muted-foreground w-8">
                    {stars}★
                  </span>
                                    <div className="flex-1 bg-border rounded-full h-2">
                                        <div
                                            className="bg-warning h-2 rounded-full animate-smooth"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-caption text-muted-foreground w-8">
                    {count}
                  </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            {/* Individual Reviews */}
            <div className="space-y-4">
                {displayedReviews?.map((review, index) => (
                    <div key={index} className="bg-card border border-border rounded-lg p-4">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-body font-semibold text-sm">
                    {review?.userName?.charAt(0)?.toUpperCase() || 'A'}
                  </span>
                                </div>
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                    <div>
                                        <h4 className="font-body font-semibold text-foreground">
                                            {review?.userName}
                                        </h4>
                                        <div className="flex items-center space-x-2">
                                            <div className="flex items-center space-x-1">
                                                {renderStars(review?.rating)}
                                            </div>
                                            <span className="text-sm text-muted-foreground font-caption">
                        {formatDate(review?.date)}
                      </span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-muted-foreground font-caption leading-relaxed">
                                    {review?.comment}
                                </p>

                                {review?.tripDate && (
                                    <p className="text-xs text-muted-foreground font-caption mt-2">
                                        Voyage effectué en {formatDate(review?.tripDate)}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Show More Button */}
            {reviews?.length > 3 && (
                <div className="text-center">
                    <Button
                        variant="outline"
                        onClick={() => setShowAllReviews(!showAllReviews)}
                        iconName={showAllReviews ? "ChevronUp" : "ChevronDown"}
                        iconPosition="right"
                        iconSize={16}
                    >
                        {showAllReviews
                            ? 'Voir moins d\'avis'
                            : `Voir tous les avis (${reviews?.length - 3} de plus)`
                        }
                    </Button>
                </div>
            )}
        </div>
    );
};

export default ReviewsSection;
