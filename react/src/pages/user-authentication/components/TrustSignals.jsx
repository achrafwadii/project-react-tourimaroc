import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
    const trustFeatures = [
        {
            icon: 'Shield',
            title: 'Sécurisé',
            description: 'Vos données sont protégées'
        },
        {
            icon: 'Lock',
            title: 'Chiffré',
            description: 'Connexion SSL 256-bit'
        },
        {
            icon: 'Award',
            title: 'Certifié',
            description: 'Agence de voyage agréée'
        }
    ];

    return (
        <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {trustFeatures?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <Icon name={feature?.icon} size={16} className="text-primary" />
                        </div>
                        <div>
                            <p className="text-sm font-body font-medium text-card-foreground">
                                {feature?.title}
                            </p>
                            <p className="text-xs text-muted-foreground font-caption">
                                {feature?.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 text-center">
                <p className="text-xs text-muted-foreground font-caption">
                    En vous connectant, vous acceptez nos{' '}
                    <button className="text-primary hover:text-primary/80 animate-smooth">
                        conditions d'utilisation
                    </button>{' '}
                    et notre{' '}
                    <button className="text-primary hover:text-primary/80 animate-smooth">
                        politique de confidentialité
                    </button>
                </p>
            </div>
        </div>
    );
};

export default TrustSignals;
