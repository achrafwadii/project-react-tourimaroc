import React, { useState } from 'react';

import Button from './Button';
import Input from './Input';
import Select from './Select';
import { Checkbox } from './Checkbox';

const FilterSidebar = ({
                           isOpen = false,
                           onClose,
                           filters = {},
                           onFiltersChange,
                           onApplyFilters,
                           onResetFilters,
                           className = ''
                       }) => {
    const [localFilters, setLocalFilters] = useState({
        destination: '',
        priceRange: { min: '', max: '' },
        duration: '',
        startDate: '',
        endDate: '',
        category: [],
        difficulty: '',
        groupSize: '',
        ...filters
    });

    const destinationOptions = [
        { value: '', label: 'Toutes les destinations' },
        { value: 'marrakech', label: 'Marrakech' },
        { value: 'fes', label: 'Fès' },
        { value: 'casablanca', label: 'Casablanca' },
        { value: 'chefchaouen', label: 'Chefchaouen' },
        { value: 'sahara', label: 'Désert du Sahara' },
        { value: 'atlas', label: 'Montagnes de l\'Atlas' },
        { value: 'essaouira', label: 'Essaouira' },
        { value: 'rabat', label: 'Rabat' }
    ];

    const durationOptions = [
        { value: '', label: 'Toutes les durées' },
        { value: '1-3', label: '1-3 jours' },
        { value: '4-7', label: '4-7 jours' },
        { value: '8-14', label: '8-14 jours' },
        { value: '15+', label: '15+ jours' }
    ];

    const difficultyOptions = [
        { value: '', label: 'Tous niveaux' },
        { value: 'easy', label: 'Facile' },
        { value: 'moderate', label: 'Modéré' },
        { value: 'challenging', label: 'Difficile' },
        { value: 'expert', label: 'Expert' }
    ];

    const groupSizeOptions = [
        { value: '', label: 'Toutes tailles' },
        { value: 'small', label: 'Petit groupe (2-8)' },
        { value: 'medium', label: 'Groupe moyen (9-16)' },
        { value: 'large', label: 'Grand groupe (17+)' },
        { value: 'private', label: 'Voyage privé' }
    ];

    const categoryOptions = [
        { value: 'cultural', label: 'Culturel' },
        { value: 'adventure', label: 'Aventure' },
        { value: 'nature', label: 'Nature' },
        { value: 'luxury', label: 'Luxe' },
        { value: 'family', label: 'Famille' },
        { value: 'romantic', label: 'Romantique' },
        { value: 'photography', label: 'Photographie' },
        { value: 'culinary', label: 'Culinaire' }
    ];

    const handleFilterChange = (key, value) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        if (onFiltersChange) {
            onFiltersChange(newFilters);
        }
    };

    const handlePriceRangeChange = (type, value) => {
        const newPriceRange = { ...localFilters?.priceRange, [type]: value };
        handleFilterChange('priceRange', newPriceRange);
    };

    const handleCategoryChange = (category, checked) => {
        const newCategories = checked
            ? [...localFilters?.category, category]
            : localFilters?.category?.filter(c => c !== category);
        handleFilterChange('category', newCategories);
    };

    const handleApply = () => {
        if (onApplyFilters) {
            onApplyFilters(localFilters);
        }
        if (window.innerWidth < 768 && onClose) {
            onClose();
        }
    };

    const handleReset = () => {
        const resetFilters = {
            destination: '',
            priceRange: { min: '', max: '' },
            duration: '',
            startDate: '',
            endDate: '',
            category: [],
            difficulty: '',
            groupSize: ''
        };
        setLocalFilters(resetFilters);
        if (onResetFilters) {
            onResetFilters();
        }
        if (onFiltersChange) {
            onFiltersChange(resetFilters);
        }
    };

    const sidebarContent = (
        <div className="h-full flex flex-col bg-card border-r border-border">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="text-lg font-heading font-semibold text-card-foreground">
                    Filtres
                </h2>
                <div className="md:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        iconName="X"
                        iconSize={20}
                    />
                </div>
            </div>

            {/* Filters Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Destination */}
                <div>
                    <Select
                        label="Destination"
                        options={destinationOptions}
                        value={localFilters?.destination}
                        onChange={(value) => handleFilterChange('destination', value)}
                        placeholder="Choisir une destination"
                    />
                </div>

                {/* Price Range */}
                <div>
                    <label className="block text-sm font-caption font-medium text-card-foreground mb-3">
                        Budget (MAD)
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        <Input
                            type="number"
                            placeholder="Min"
                            value={localFilters?.priceRange?.min}
                            onChange={(e) => handlePriceRangeChange('min', e?.target?.value)}
                        />
                        <Input
                            type="number"
                            placeholder="Max"
                            value={localFilters?.priceRange?.max}
                            onChange={(e) => handlePriceRangeChange('max', e?.target?.value)}
                        />
                    </div>
                </div>

                {/* Dates */}
                <div className="space-y-3">
                    <Input
                        label="Date de départ"
                        type="date"
                        value={localFilters?.startDate}
                        onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
                    />
                    <Input
                        label="Date de retour"
                        type="date"
                        value={localFilters?.endDate}
                        onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
                    />
                </div>

                {/* Duration */}
                <div>
                    <Select
                        label="Durée"
                        options={durationOptions}
                        value={localFilters?.duration}
                        onChange={(value) => handleFilterChange('duration', value)}
                        placeholder="Choisir une durée"
                    />
                </div>

                {/* Categories */}
                <div>
                    <label className="block text-sm font-caption font-medium text-card-foreground mb-3">
                        Type de voyage
                    </label>
                    <div className="space-y-2">
                        {categoryOptions?.map((category) => (
                            <Checkbox
                                key={category?.value}
                                label={category?.label}
                                checked={localFilters?.category?.includes(category?.value)}
                                onChange={(e) => handleCategoryChange(category?.value, e?.target?.checked)}
                            />
                        ))}
                    </div>
                </div>

                {/* Difficulty */}
                <div>
                    <Select
                        label="Niveau de difficulté"
                        options={difficultyOptions}
                        value={localFilters?.difficulty}
                        onChange={(value) => handleFilterChange('difficulty', value)}
                        placeholder="Choisir un niveau"
                    />
                </div>

                {/* Group Size */}
                <div>
                    <Select
                        label="Taille du groupe"
                        options={groupSizeOptions}
                        value={localFilters?.groupSize}
                        onChange={(value) => handleFilterChange('groupSize', value)}
                        placeholder="Choisir la taille"
                    />
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-border space-y-3">
                <Button
                    variant="default"
                    fullWidth
                    onClick={handleApply}
                    iconName="Search"
                    iconPosition="left"
                    iconSize={16}
                >
                    Appliquer les filtres
                </Button>
                <Button
                    variant="outline"
                    fullWidth
                    onClick={handleReset}
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={16}
                >
                    Réinitialiser
                </Button>
            </div>
        </div>
    );

    // Desktop sidebar
    if (window.innerWidth >= 768) {
        return (
            <div className={`w-80 ${className}`}>
                {sidebarContent}
            </div>
        );
    }

    // Mobile slide-out panel
    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-background/80 backdrop-blur-sm animate-smooth"
                        onClick={onClose}
                    />

                    {/* Slide-out panel */}
                    <div className="fixed inset-y-0 left-0 w-80 max-w-[85vw] animate-smooth-slow">
                        {sidebarContent}
                    </div>
                </div>
            )}
        </>
    );
};

export default FilterSidebar;
