import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PackingList = ({ packingItems = [], tripType = 'general' }) => {
    const [checkedItems, setCheckedItems] = useState({});
    const [showAll, setShowAll] = useState(false);

    const handleItemCheck = (itemId, checked) => {
        setCheckedItems(prev => ({
            ...prev,
            [itemId]: checked
        }));
    };

    const resetChecklist = () => {
        setCheckedItems({});
    };

    const categorizedItems = packingItems?.reduce((acc, item) => {
        const category = item?.category || 'Général';
        if (!acc?.[category]) {
            acc[category] = [];
        }
        acc?.[category]?.push(item);
        return acc;
    }, {});

    const getCategoryIcon = (category) => {
        switch (category?.toLowerCase()) {
            case 'vêtements': return 'Shirt';
            case 'équipement': return 'Backpack';
            case 'documents': return 'FileText';
            case 'santé': return 'Heart';
            case 'électronique': return 'Smartphone';
            case 'accessoires': return 'Watch';
            default: return 'Package';
        }
    };

    const getImportanceColor = (importance) => {
        switch (importance?.toLowerCase()) {
            case 'essentiel': return 'text-error';
            case 'recommandé': return 'text-warning';
            case 'optionnel': return 'text-muted-foreground';
            default: return 'text-muted-foreground';
        }
    };

    if (!packingItems || packingItems?.length === 0) {
        return (
            <div className="bg-muted rounded-lg p-6 text-center">
                <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-foreground mb-2">
                    Liste de bagages non disponible
                </h3>
                <p className="text-muted-foreground font-caption">
                    Une liste détaillée vous sera fournie après la réservation.
                </p>
            </div>
        );
    }

    const totalItems = packingItems?.length;
    const checkedCount = Object.values(checkedItems)?.filter(Boolean)?.length;
    const progress = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-semibold text-foreground">
                    Liste de bagages recommandée
                </h2>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={resetChecklist}
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={14}
                >
                    Réinitialiser
                </Button>
            </div>
            {/* Progress Bar */}
            <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-caption text-muted-foreground">
            Progression
          </span>
                    <span className="text-sm font-body font-semibold text-foreground">
            {checkedCount} / {totalItems} éléments
          </span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                    <div
                        className="bg-primary h-2 rounded-full animate-smooth"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
            {/* Important Notice */}
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                    <Icon name="Info" size={20} className="text-accent mt-0.5" />
                    <div>
                        <h3 className="font-body font-semibold text-foreground mb-1">
                            Conseils importants
                        </h3>
                        <ul className="text-sm text-muted-foreground font-caption space-y-1">
                            <li>• Vérifiez les restrictions de bagages de votre compagnie aérienne</li>
                            <li>• Adaptez votre équipement selon la saison et la météo</li>
                            <li>• Gardez les documents importants dans votre bagage à main</li>
                        </ul>
                    </div>
                </div>
            </div>
            {/* Packing Categories */}
            <div className="space-y-6">
                {Object.entries(categorizedItems)?.map(([category, items]) => (
                    <div key={category} className="bg-card border border-border rounded-lg p-4">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Icon name={getCategoryIcon(category)} size={16} className="text-primary" />
                            </div>
                            <h3 className="font-heading font-semibold text-card-foreground">
                                {category}
                            </h3>
                            <span className="text-sm text-muted-foreground font-caption">
                ({items?.length} éléments)
              </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {items?.map((item, index) => {
                                const itemId = `${category}-${index}`;
                                const isChecked = checkedItems?.[itemId] || false;

                                return (
                                    <div
                                        key={itemId}
                                        className={`flex items-center space-x-3 p-3 rounded-lg border animate-smooth ${
                                            isChecked
                                                ? 'bg-success/5 border-success/20' :'bg-muted border-transparent hover:border-border'
                                        }`}
                                    >
                                        <Checkbox
                                            checked={isChecked}
                                            onChange={(e) => handleItemCheck(itemId, e?.target?.checked)}
                                        />
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2">
                        <span className={`font-body ${isChecked ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {item?.name}
                        </span>
                                                {item?.importance && (
                                                    <span className={`text-xs font-caption ${getImportanceColor(item?.importance)}`}>
                            ({item?.importance})
                          </span>
                                                )}
                                            </div>
                                            {item?.description && (
                                                <p className="text-xs text-muted-foreground font-caption mt-1">
                                                    {item?.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
            {/* Download/Print Options */}
            <div className="flex flex-col sm:flex-row gap-3">
                <Button
                    variant="outline"
                    onClick={() => window.print()}
                    iconName="Printer"
                    iconPosition="left"
                    iconSize={16}
                    className="flex-1"
                >
                    Imprimer la liste
                </Button>
                <Button
                    variant="outline"
                    onClick={() => {
                        const text = packingItems?.map(item => `☐ ${item?.name}`)?.join('\n');
                        navigator.clipboard?.writeText(text);
                    }}
                    iconName="Copy"
                    iconPosition="left"
                    iconSize={16}
                    className="flex-1"
                >
                    Copier la liste
                </Button>
            </div>
        </div>
    );
};

export default PackingList;
