import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ pendingActions = [] }) => {
    const defaultActions = [
        {
            id: 'browse-trips',
            title: 'Découvrir de nouveaux voyages',
            description: 'Explorez notre sélection de voyages au Maroc',
            icon: 'Search',
            color: 'text-primary bg-primary/10',
            action: 'link',
            link: '/trip-listings'
        },
        {
            id: 'contact-support',
            title: 'Contacter le support',
            description: 'Une question ? Notre équipe est là pour vous aider',
            icon: 'MessageCircle',
            color: 'text-accent bg-accent/10',
            action: 'contact'
        }
    ];

    const allActions = [...pendingActions, ...defaultActions];

    const handleAction = (action) => {
        switch (action?.action) {
            case 'contact':
                window.open('mailto:support@tourimaroc.com', '_blank');
                break;
            case 'payment': console.log('Redirect to payment:', action?.reservationId);
                break;
            case 'documents':
                console.log('Show documents modal:', action?.reservationId);
                break;
            default:
                break;
        }
    };

    if (allActions?.length === 0) {
        return null;
    }

    return (
        <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-heading font-semibold text-lg text-card-foreground mb-4">
                Actions rapides
            </h3>
            <div className="space-y-3">
                {allActions?.map((action) => (
                    <div
                        key={action?.id}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg animate-smooth hover:bg-muted/80"
                    >
                        <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action?.color}`}>
                                <Icon name={action?.icon} size={20} />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-body font-medium text-card-foreground">
                                    {action?.title}
                                </h4>
                                <p className="text-sm text-muted-foreground font-caption">
                                    {action?.description}
                                </p>
                            </div>
                        </div>
                        <div>
                            {action?.action === 'link' ? (
                                <Link to={action?.link}>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        iconName="ArrowRight"
                                        iconPosition="right"
                                        iconSize={16}
                                    >
                                        Voir
                                    </Button>
                                </Link>
                            ) : (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleAction(action)}
                                    iconName="ArrowRight"
                                    iconPosition="right"
                                    iconSize={16}
                                >
                                    {action?.buttonText || 'Action'}
                                </Button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuickActions;
