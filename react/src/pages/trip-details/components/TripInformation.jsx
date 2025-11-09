import React from 'react';
import Icon from '../../../components/AppIcon';

const TripInformation = ({ trip = {} }) => {
    const {
        title = '',
        description = '',
        destination = '',
        duration = '',
        difficulty = '',
        groupSize = '',
        included = [],
        itinerary = [],
        meetingPoint = '',
        cancellationPolicy = ''
    } = trip;

    const getDifficultyColor = (level) => {
        switch (level?.toLowerCase()) {
            case 'facile': return 'text-success bg-success/10';
            case 'modéré': return 'text-warning bg-warning/10';
            case 'difficile': return 'text-error bg-error/10';
            default: return 'text-muted-foreground bg-muted';
        }
    };

    return (
        <div className="space-y-8">
            {/* Trip Header */}
            <div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                    {title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                    <div className="flex items-center space-x-2">
                        <Icon name="MapPin" size={16} />
                        <span className="font-caption">{destination}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Icon name="Clock" size={16} />
                        <span className="font-caption">{duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Icon name="Users" size={16} />
                        <span className="font-caption">{groupSize}</span>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-caption ${getDifficultyColor(difficulty)}`}>
                        {difficulty}
                    </div>
                </div>
            </div>
            {/* Description */}
            <div>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                    Description
                </h2>
                <div className="prose prose-gray max-w-none">
                    <p className="text-muted-foreground font-body leading-relaxed whitespace-pre-line">
                        {description}
                    </p>
                </div>
            </div>
            {/* Itinerary */}
            {itinerary && itinerary?.length > 0 && (
                <div>
                    <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                        Itinéraire détaillé
                    </h2>
                    <div className="space-y-4">
                        {itinerary?.map((day, index) => (
                            <div key={index} className="bg-muted rounded-lg p-4">
                                <div className="flex items-start space-x-3">
                                    <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                                        {day?.day || index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-body font-semibold text-foreground mb-2">
                                            {day?.title}
                                        </h3>
                                        <p className="text-muted-foreground font-caption leading-relaxed">
                                            {day?.description}
                                        </p>
                                        {day?.activities && day?.activities?.length > 0 && (
                                            <ul className="mt-3 space-y-1">
                                                {day?.activities?.map((activity, actIndex) => (
                                                    <li key={actIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                                                        <Icon name="Check" size={14} className="text-success" />
                                                        <span className="font-caption">{activity}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {/* Included Services */}
            {included && included?.length > 0 && (
                <div>
                    <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                        Services inclus
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {included?.map((service, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                                <Icon name="Check" size={16} className="text-success" />
                                <span className="font-body text-foreground">{service}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {/* Meeting Point */}
            {meetingPoint && (
                <div>
                    <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                        Point de rendez-vous
                    </h2>
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                            <Icon name="MapPin" size={20} className="text-accent mt-0.5" />
                            <div>
                                <p className="font-body text-foreground">{meetingPoint}</p>
                                <p className="text-sm text-muted-foreground font-caption mt-1">
                                    Les détails exacts vous seront communiqués 48h avant le départ
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Cancellation Policy */}
            {cancellationPolicy && (
                <div>
                    <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                        Politique d'annulation
                    </h2>
                    <div className="bg-muted rounded-lg p-4">
                        <p className="text-muted-foreground font-caption leading-relaxed whitespace-pre-line">
                            {cancellationPolicy}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TripInformation;
