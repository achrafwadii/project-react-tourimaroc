import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = () => {
    const stats = [
        {
            id: 1,
            title: "Réservations totales",
            value: "1,247",
            change: "+12%",
            changeType: "positive",
            icon: "Calendar",
            color: "bg-primary"
        },
        {
            id: 2,
            title: "Revenus (MAD)",
            value: "2,847,500",
            change: "+8.5%",
            changeType: "positive",
            icon: "DollarSign",
            color: "bg-success"
        },
        {
            id: 3,
            title: "Voyages actifs",
            value: "89",
            change: "+3",
            changeType: "positive",
            icon: "MapPin",
            color: "bg-accent"
        },
        {
            id: 4,
            title: "Utilisateurs",
            value: "3,456",
            change: "+15%",
            changeType: "positive",
            icon: "Users",
            color: "bg-secondary"
        }
    ];

    const formatNumber = (num) => {
        return new Intl.NumberFormat('fr-MA')?.format(num);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats?.map((stat) => (
                <div key={stat?.id} className="bg-card rounded-lg border border-border p-6 shadow-warm">
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-caption text-muted-foreground mb-1">
                                {stat?.title}
                            </p>
                            <p className="text-2xl font-mono font-bold text-card-foreground">
                                {stat?.value}
                            </p>
                            <div className="flex items-center mt-2">
                                <Icon
                                    name={stat?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'}
                                    size={14}
                                    className={stat?.changeType === 'positive' ? 'text-success' : 'text-error'}
                                />
                                <span className={`text-sm font-caption ml-1 ${
                                    stat?.changeType === 'positive' ? 'text-success' : 'text-error'
                                }`}>
                  {stat?.change}
                </span>
                                <span className="text-sm font-caption text-muted-foreground ml-1">
                  ce mois
                </span>
                            </div>
                        </div>
                        <div className={`w-12 h-12 ${stat?.color} rounded-lg flex items-center justify-center`}>
                            <Icon name={stat?.icon} size={24} color="white" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardStats;
