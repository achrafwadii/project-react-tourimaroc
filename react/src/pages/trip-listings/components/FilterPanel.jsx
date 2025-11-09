import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({
                         filters,
                         onFiltersChange,
                         onApplyFilters,
                         onResetFilters,
                         isCollapsed = false,
                         onToggleCollapse
                     }) => {
    const [localFilters, setLocalFilters] = useState(filters);

    const regionOptions = [
        { value: '', label: 'Toutes les régions' },
        { value: 'atlas', label: 'Montagnes de l\'Atlas' },
        { value: 'sahara', label: 'Désert du Sahara' },
        { value: 'coast', label: 'Côte Atlantique' },
        { value: 'imperial', label: 'Villes Impériales' },
        { value: 'rif', label: 'Montagnes du Rif' },
        { value: 'south', label: 'Sud Marocain' }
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
        { value: 'challenging', label: 'Difficile' }
    ];

    const categoryOptions = [
        { value: 'cultural', label: 'Culturel' },
        { value: 'adventure', label: 'Aventure' },
        { value: 'nature', label: 'Nature' },
        { value: 'luxury', label: 'Luxe' },
        { value: 'family', label: 'Famille' },
        { value: 'photography', label: 'Photographie' }
    ];

    const handleFilterChange = (key, value) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        if (onFiltersChange) {
            onFiltersChange(newFilters);
        }
    };

    const handlePriceChange = (type, value) => {
        const newPriceRange = { ...localFilters?.priceRange, [type]: value };
        handleFilterChange('priceRange', newPriceRange);
    };

    const handleCategoryChange = (category, checked) => {
        const newCategories = checked
            ? [...localFilters?.categories, category]
            : localFilters?.categories?.filter(c => c !== category);
        handleFilterChange('categories', newCategories);
    };

    const handleApply = () => {
        if (onApplyFilters) {
            onApplyFilters(localFilters);
        }
    };

    const handleReset = () => {
        const resetFilters = {
            search: '',
            region: '',
            priceRange: { min: '', max: '' },
            duration: '',
            startDate: '',
            endDate: '',
            difficulty: '',
            categories: []
        };
        setLocalFilters(resetFilters);
        if (onResetFilters) {
            onResetFilters();
        }
    };

    const getActiveFiltersCount = () => {
        let count = 0;
        if (localFilters?.search) count++;
        if (localFilters?.region) count++;
        if (localFilters?.priceRange?.min || localFilters?.priceRange?.max) count++;
        if (localFilters?.duration) count++;
        if (localFilters?.startDate) count++;
        if (localFilters?.endDate) count++;
        if (localFilters?.difficulty) count++;
        if (localFilters?.categories?.length > 0) count++;
        return count;
    };

    return (
        <div className="bg-card border border-border rounded-lg shadow-warm">
            {/* Header - Mobile */}
            <div className="md:hidden flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center space-x-2">
                    <Icon name="Filter" size={20} className="text-primary" />
                    <h2 className="font-heading font-semibold text-card-foreground">
                        Filtres
                    </h2>
                    {getActiveFiltersCount() > 0 && (
                        <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-caption rounded-full">
              {getActiveFiltersCount()}
            </span>
                    )}
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onToggleCollapse}
                    iconName={isCollapsed ? "ChevronDown" : "ChevronUp"}
                    iconSize={20}
                />
            </div>
            {/* Desktop Header */}
            <div className="hidden md:block p-4 border-b border-border">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Icon name="Filter" size={20} className="text-primary" />
                        <h2 className="font-heading font-semibold text-card-foreground">
                            Filtres de recherche
                        </h2>
                    </div>
                    {getActiveFiltersCount() > 0 && (
                        <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-caption rounded-full">
              {getActiveFiltersCount()} actifs
            </span>
                    )}
                </div>
            </div>
            {/* Filter Content */}
            <div className={`${isCollapsed ? 'hidden md:block' : 'block'}`}>
                <div className="p-4 space-y-4">
                    {/* Search */}
                    <Input
                        label="Recherche"
                        type="search"
                        placeholder="Rechercher un voyage..."
                        value={localFilters?.search}
                        onChange={(e) => handleFilterChange('search', e?.target?.value)}
                    />

                    {/* Region & Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                            label="Région"
                            options={regionOptions}
                            value={localFilters?.region}
                            onChange={(value) => handleFilterChange('region', value)}
                            placeholder="Choisir une région"
                        />
                        <Select
                            label="Durée"
                            options={durationOptions}
                            value={localFilters?.duration}
                            onChange={(value) => handleFilterChange('duration', value)}
                            placeholder="Choisir une durée"
                        />
                    </div>

                    {/* Price Range */}
                    <div>
                        <label className="block text-sm font-caption font-medium text-card-foreground mb-2">
                            Budget (MAD)
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <Input
                                type="number"
                                placeholder="Prix min"
                                value={localFilters?.priceRange?.min}
                                onChange={(e) => handlePriceChange('min', e?.target?.value)}
                            />
                            <Input
                                type="number"
                                placeholder="Prix max"
                                value={localFilters?.priceRange?.max}
                                onChange={(e) => handlePriceChange('max', e?.target?.value)}
                            />
                        </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                    {/* Difficulty */}
                    <Select
                        label="Niveau de difficulté"
                        options={difficultyOptions}
                        value={localFilters?.difficulty}
                        onChange={(value) => handleFilterChange('difficulty', value)}
                        placeholder="Choisir un niveau"
                    />

                    {/* Categories */}
                    <div>
                        <label className="block text-sm font-caption font-medium text-card-foreground mb-3">
                            Type de voyage
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {categoryOptions?.map((category) => (
                                <Checkbox
                                    key={category?.value}
                                    label={category?.label}
                                    checked={localFilters?.categories?.includes(category?.value)}
                                    onChange={(e) => handleCategoryChange(category?.value, e?.target?.checked)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="p-4 border-t border-border">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                            variant="default"
                            onClick={handleApply}
                            className="flex-1"
                            iconName="Search"
                            iconPosition="left"
                            iconSize={16}
                        >
                            Appliquer les filtres
                        </Button>
                        <Button
                            variant="outline"
                            onClick={handleReset}
                            iconName="RotateCcw"
                            iconPosition="left"
                            iconSize={16}
                        >
                            Réinitialiser
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;
