import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }) => {
    const statItems = [
        {
            label: 'Voyages réservés',
            value: stats?.totalTrips || 0,
            icon: 'MapPin',
            color: 'text-primary bg-primary/10'
        },
        {
            label: 'Destinations visitées',
            value: stats?.destinationsVisited || 0,
            icon: 'Globe',
            color: 'text-secondary bg-secondary/10'
        },
        {
            label: 'Points fidélité',
            value: stats?.loyaltyPoints || 0,
            icon: 'Star',
            color: 'text-warning bg-warning/10'
        },
        {
            label: 'Économies totales',
            value: `${stats?.totalSavings || 0} MAD`,
            icon: 'Wallet',
            color: 'text-success bg-success/10'
        }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statItems?.map((item, index) => (
                <div
                    key={index}
                    className="bg-card border border-border rounded-lg p-4 animate-smooth hover:shadow-warm"
                >
                    <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item?.color}`}>
                            <Icon name={item?.icon} size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-caption text-muted-foreground truncate">
                                {item?.label}
                            </p>
                            <p className="text-lg font-heading font-semibold text-card-foreground">
                                {item?.value}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StatsOverview;
