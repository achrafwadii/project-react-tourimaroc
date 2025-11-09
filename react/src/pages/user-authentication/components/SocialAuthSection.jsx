import React from 'react';
import Button from '../../../components/ui/Button';

const SocialAuthSection = ({ onSocialLogin }) => {
    const socialProviders = [
        { id: 'google', name: 'Google', icon: 'Chrome' },
        { id: 'facebook', name: 'Facebook', icon: 'Facebook' }
    ];

    return (
        <div className="mt-6">
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-background text-muted-foreground font-caption">
            Ou continuer avec
          </span>
                </div>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {socialProviders?.map((provider) => (
                    <Button
                        key={provider?.id}
                        variant="outline"
                        onClick={() => onSocialLogin(provider?.id)}
                        iconName={provider?.icon}
                        iconPosition="left"
                        iconSize={16}
                        className="w-full"
                    >
                        {provider?.name}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default SocialAuthSection;
