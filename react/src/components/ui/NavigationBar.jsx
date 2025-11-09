import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const NavigationBar = ({ isAuthenticated = false, userRole = 'user', onAuthClick, onLogout }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navigationItems = [
        { label: 'Accueil', path: '/home-page', icon: 'Home' },
        { label: 'Voyages', path: '/trip-listings', icon: 'MapPin' },
    ];

    const userMenuItems = [
        { label: 'Mon Tableau de Bord', path: '/user-dashboard', icon: 'User' },
    ];

    const adminMenuItems = [
        { label: 'Administration', path: '/admin-panel', icon: 'Settings' },
    ];

    const isActivePath = (path) => {
        if (path === '/home-page' && location?.pathname === '/') return true;
        return location?.pathname === path;
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const Logo = () => (
        <Link to="/home-page" className="flex items-center space-x-2 animate-smooth hover:opacity-80">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Mountain" size={20} color="white" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">TouriMaroc</span>
        </Link>
    );

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-warm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Logo />

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {/* Main Navigation */}
                            <div className="flex items-center space-x-6">
                                {navigationItems?.map((item) => (
                                    <Link
                                        key={item?.path}
                                        to={item?.path}
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body font-medium animate-smooth ${
                                            isActivePath(item?.path)
                                                ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                                        }`}
                                    >
                                        <Icon name={item?.icon} size={16} />
                                        <span>{item?.label}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* User Actions */}
                            <div className="flex items-center space-x-4">
                                {isAuthenticated ? (
                                    <>
                                        {/* User Menu */}
                                        {userMenuItems?.map((item) => (
                                            <Link
                                                key={item?.path}
                                                to={item?.path}
                                                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body font-medium animate-smooth ${
                                                    isActivePath(item?.path)
                                                        ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                }`}
                                            >
                                                <Icon name={item?.icon} size={16} />
                                                <span>{item?.label}</span>
                                            </Link>
                                        ))}

                                        {/* Admin Menu (if admin) */}
                                        {userRole === 'admin' && adminMenuItems?.map((item) => (
                                            <Link
                                                key={item?.path}
                                                to={item?.path}
                                                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body font-medium animate-smooth ${
                                                    isActivePath(item?.path)
                                                        ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                }`}
                                            >
                                                <Icon name={item?.icon} size={16} />
                                                <span>{item?.label}</span>
                                            </Link>
                                        ))}

                                        {/* Logout Button */}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={onLogout}
                                            iconName="LogOut"
                                            iconPosition="left"
                                            iconSize={16}
                                        >
                                            Déconnexion
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        variant="default"
                                        size="sm"
                                        onClick={onAuthClick}
                                        iconName="User"
                                        iconPosition="left"
                                        iconSize={16}
                                    >
                                        Connexion
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleMobileMenu}
                                iconName={isMobileMenuOpen ? "X" : "Menu"}
                                iconSize={20}
                            />
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-40 md:hidden">
                        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={closeMobileMenu} />
                        <div className="fixed top-16 left-0 right-0 bg-background border-b border-border shadow-warm-lg">
                            <div className="px-4 py-6 space-y-4">
                                {/* Main Navigation */}
                                {navigationItems?.map((item) => (
                                    <Link
                                        key={item?.path}
                                        to={item?.path}
                                        onClick={closeMobileMenu}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-body font-medium animate-smooth ${
                                            isActivePath(item?.path)
                                                ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                                        }`}
                                    >
                                        <Icon name={item?.icon} size={20} />
                                        <span>{item?.label}</span>
                                    </Link>
                                ))}

                                {/* Divider */}
                                <div className="border-t border-border my-4" />

                                {/* User Actions */}
                                {isAuthenticated ? (
                                    <>
                                        {/* User Menu */}
                                        {userMenuItems?.map((item) => (
                                            <Link
                                                key={item?.path}
                                                to={item?.path}
                                                onClick={closeMobileMenu}
                                                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-body font-medium animate-smooth ${
                                                    isActivePath(item?.path)
                                                        ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                }`}
                                            >
                                                <Icon name={item?.icon} size={20} />
                                                <span>{item?.label}</span>
                                            </Link>
                                        ))}

                                        {/* Admin Menu (if admin) */}
                                        {userRole === 'admin' && adminMenuItems?.map((item) => (
                                            <Link
                                                key={item?.path}
                                                to={item?.path}
                                                onClick={closeMobileMenu}
                                                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-body font-medium animate-smooth ${
                                                    isActivePath(item?.path)
                                                        ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                }`}
                                            >
                                                <Icon name={item?.icon} size={20} />
                                                <span>{item?.label}</span>
                                            </Link>
                                        ))}

                                        {/* Logout Button */}
                                        <button
                                            onClick={() => {
                                                onLogout();
                                                closeMobileMenu();
                                            }}
                                            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-body font-medium text-destructive hover:bg-destructive/10 animate-smooth w-full"
                                        >
                                            <Icon name="LogOut" size={20} />
                                            <span>Déconnexion</span>
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => {
                                            onAuthClick();
                                            closeMobileMenu();
                                        }}
                                        className="flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-body font-medium text-primary hover:bg-primary/10 animate-smooth w-full"
                                    >
                                        <Icon name="User" size={20} />
                                        <span>Connexion</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </nav>
            {/* Spacer to prevent content from being hidden behind fixed navbar */}
            <div className="h-16" />
        </>
    );
};

export default NavigationBar;
