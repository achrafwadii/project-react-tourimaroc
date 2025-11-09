import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = () => {
    const activities = [
        {
            id: 1,
            type: "booking",
            user: "Marie Dubois",
            action: "a réservé",
            target: "Voyage à Marrakech - 7 jours",
            amount: "4,500 MAD",
            timestamp: "Il y a 5 minutes",
            icon: "Calendar",
            iconColor: "text-primary"
        },
        {
            id: 2,
            type: "payment",
            user: "Ahmed Benali",
            action: "a payé",
            target: "Désert du Sahara - 3 jours",
            amount: "2,800 MAD",
            timestamp: "Il y a 12 minutes",
            icon: "CreditCard",
            iconColor: "text-success"
        },
        {
            id: 3,
            type: "cancellation",
            user: "Sophie Martin",
            action: "a annulé",
            target: "Atlas Mountains Trek",
            amount: "-3,200 MAD",
            timestamp: "Il y a 25 minutes",
            icon: "XCircle",
            iconColor: "text-error"
        },
        {
            id: 4,
            type: "registration",
            user: "Karim Alaoui",
            action: "s\'est inscrit",
            target: "Nouveau compte utilisateur",
            amount: "",
            timestamp: "Il y a 1 heure",
            icon: "UserPlus",
            iconColor: "text-accent"
        },
        {
            id: 5,
            type: "booking",
            user: "Elena Rodriguez",
            action: "a réservé",
            target: "Chefchaouen & Fès - 5 jours",
            amount: "3,750 MAD",
            timestamp: "Il y a 2 heures",
            icon: "Calendar",
            iconColor: "text-primary"
        }
    ];

    return (
        <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-heading font-semibold text-card-foreground">
                    Activité récente
                </h3>
                <button className="text-sm font-caption text-primary hover:text-primary/80 animate-smooth">
                    Voir tout
                </button>
            </div>
            <div className="space-y-4">
                {activities?.map((activity) => (
                    <div key={activity?.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-muted animate-smooth">
                        <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                                <Icon name={activity?.icon} size={16} className={activity?.iconColor} />
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-body text-card-foreground">
                                    <span className="font-medium">{activity?.user}</span>
                                    <span className="text-muted-foreground"> {activity?.action} </span>
                                    <span className="font-medium">{activity?.target}</span>
                                </p>
                                {activity?.amount && (
                                    <span className={`text-sm font-mono font-medium ${
                                        activity?.amount?.startsWith('-') ? 'text-error' : 'text-success'
                                    }`}>
                    {activity?.amount}
                  </span>
                                )}
                            </div>
                            <p className="text-xs font-caption text-muted-foreground mt-1">
                                {activity?.timestamp}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentActivity;
