import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SortControls = ({
                          sortBy,
                          sortOrder,
                          onSortChange,
                          viewMode,
                          onViewModeChange,
                          resultsCount = 0,
                          isLoading = false
                      }) => {
    const sortOptions = [
        { value: 'popularity', label: 'Popularité' },
        { value: 'price', label: 'Prix' },
        { value: 'duration', label: 'Durée' },
        { value: 'startDate', label: 'Date de départ' },
        { value: 'rating', label: 'Note' },
        { value: 'title', label: 'Nom' }
    ];

    const handleSortChange = (newSortBy) => {
        if (newSortBy === sortBy) {
            // Toggle order if same field
            onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            // Default order for new field
            const defaultOrder = newSortBy === 'price' || newSortBy === 'duration' ? 'asc' : 'desc';
            onSortChange(newSortBy, defaultOrder);
        }
    };

    const getSortIcon = (field) => {
        if (sortBy !== field) return 'ArrowUpDown';
        return sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown';
    };

    const getSortLabel = (field) => {
        const option = sortOptions?.find(opt => opt?.value === field);
        return option ? option?.label : field;
    };

    return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-warm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Results count */}
                <div className="flex items-center space-x-2">
                    <Icon name="Search" size={16} className="text-muted-foreground" />
                    <span className="text-sm font-caption text-muted-foreground">
            {isLoading ? (
                'Recherche en cours...'
            ) : (
                <>
                    <span className="font-medium text-card-foreground">{resultsCount}</span>
                    {' '}voyage{resultsCount !== 1 ? 's' : ''} trouvé{resultsCount !== 1 ? 's' : ''}
                </>
            )}
          </span>
                </div>

                {/* Sort and View Controls */}
                <div className="flex items-center space-x-4">
                    {/* Sort Controls */}
                    <div className="flex items-center space-x-2">
            <span className="text-sm font-caption text-muted-foreground hidden sm:block">
              Trier par:
            </span>

                        {/* Desktop Sort Buttons */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {sortOptions?.map((option) => (
                                <Button
                                    key={option?.value}
                                    variant={sortBy === option?.value ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleSortChange(option?.value)}
                                    iconName={getSortIcon(option?.value)}
                                    iconPosition="right"
                                    iconSize={14}
                                >
                                    {option?.label}
                                </Button>
                            ))}
                        </div>

                        {/* Mobile/Tablet Sort Dropdown */}
                        <div className="lg:hidden">
                            <Select
                                options={sortOptions}
                                value={sortBy}
                                onChange={(value) => handleSortChange(value)}
                                placeholder="Trier par..."
                                className="min-w-[140px]"
                            />
                        </div>

                        {/* Sort Order Toggle */}
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc')}
                            iconName={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
                            iconSize={16}
                        />
                    </div>

                    {/* View Mode Toggle */}
                    <div className="flex items-center border border-border rounded-md">
                        <Button
                            variant={viewMode === 'grid' ? "default" : "ghost"}
                            size="sm"
                            onClick={() => onViewModeChange('grid')}
                            iconName="Grid3X3"
                            iconSize={16}
                            className="rounded-r-none border-r border-border"
                        />
                        <Button
                            variant={viewMode === 'list' ? "default" : "ghost"}
                            size="sm"
                            onClick={() => onViewModeChange('list')}
                            iconName="List"
                            iconSize={16}
                            className="rounded-l-none"
                        />
                    </div>
                </div>
            </div>
            {/* Active Sort Indicator */}
            {sortBy && (
                <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex items-center space-x-2 text-sm">
                        <Icon name="Filter" size={14} className="text-primary" />
                        <span className="font-caption text-muted-foreground">
              Trié par:
            </span>
                        <span className="font-medium text-card-foreground">
              {getSortLabel(sortBy)}
            </span>
                        <span className="text-muted-foreground">
              ({sortOrder === 'asc' ? 'croissant' : 'décroissant'})
            </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SortControls;
