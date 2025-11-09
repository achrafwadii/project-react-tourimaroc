import React from 'react';


const AuthenticationTabs = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'login', label: 'Connexion' },
        { id: 'register', label: 'Inscription' }
    ];

    return (
        <div className="flex bg-muted rounded-lg p-1 mb-6">
            {tabs?.map((tab) => (
                <button
                    key={tab?.id}
                    onClick={() => onTabChange(tab?.id)}
                    className={`flex-1 px-4 py-2 text-sm font-body font-medium rounded-md animate-smooth ${
                        activeTab === tab?.id
                            ? 'bg-card text-card-foreground shadow-warm'
                            : 'text-muted-foreground hover:text-card-foreground'
                    }`}
                >
                    {tab?.label}
                </button>
            ))}
        </div>
    );
};

export default AuthenticationTabs;
