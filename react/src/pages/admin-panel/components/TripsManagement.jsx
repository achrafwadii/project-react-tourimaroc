import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Image from '../../../components/AppImage';

const TripsManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedTrips, setSelectedTrips] = useState([]);

    const trips = [
        {
            id: 1,
            title: "Marrakech Impériale - 7 jours",
            destination: "Marrakech",
            price: 4500,
            duration: "7 jours",
            startDate: "2024-11-15",
            endDate: "2024-11-22",
            availability: 12,
            maxCapacity: 20,
            status: "active",
            image: "https://images.unsplash.com/photo-1544517333-3ceafba4d01b",
            imageAlt: "Vue panoramique de la place Jemaa el-Fna à Marrakech avec la mosquée Koutoubia en arrière-plan au coucher du soleil",
            bookings: 8
        },
        {
            id: 2,
            title: "Désert du Sahara - 3 jours",
            destination: "Merzouga",
            price: 2800,
            duration: "3 jours",
            startDate: "2024-11-20",
            endDate: "2024-11-23",
            availability: 6,
            maxCapacity: 15,
            status: "active",
            image: "https://images.unsplash.com/photo-1731355775971-222e762d8887",
            imageAlt: "Caravane de chameaux traversant les dunes dorées du désert du Sahara sous un ciel bleu éclatant",
            bookings: 9
        },
        {
            id: 3,
            title: "Chefchaouen & Fès - 5 jours",
            destination: "Chefchaouen",
            price: 3750,
            duration: "5 jours",
            startDate: "2024-12-01",
            endDate: "2024-12-06",
            availability: 0,
            maxCapacity: 18,
            status: "full",
            image: "https://images.unsplash.com/photo-1592151365082-14ce084c1a8b",
            imageAlt: "Rues étroites aux murs bleus caractéristiques de Chefchaouen avec des escaliers en pierre et des portes colorées",
            bookings: 18
        },
        {
            id: 4,
            title: "Atlas Mountains Trek",
            destination: "Haut Atlas",
            price: 3200,
            duration: "4 jours",
            startDate: "2024-11-25",
            endDate: "2024-11-29",
            availability: 8,
            maxCapacity: 12,
            status: "draft",
            image: "https://images.unsplash.com/photo-1681689744251-3f9d4d870a68",
            imageAlt: "Sentier de randonnée dans les montagnes de l'Atlas avec des pics enneigés et des vallées verdoyantes",
            bookings: 4
        },
        {
            id: 5,
            title: "Essaouira Côtière - 4 jours",
            destination: "Essaouira",
            price: 2900,
            duration: "4 jours",
            startDate: "2024-12-10",
            endDate: "2024-12-14",
            availability: 15,
            maxCapacity: 16,
            status: "active",
            image: "https://images.unsplash.com/photo-1627827623351-b34fc0153926",
            imageAlt: "Port d\'Essaouira avec des bateaux de pêche bleus et blancs et les remparts historiques de la médina",
            bookings: 1
        }];


    const statusOptions = [
        { value: '', label: 'Tous les statuts' },
        { value: 'active', label: 'Actif' },
        { value: 'draft', label: 'Brouillon' },
        { value: 'full', label: 'Complet' },
        { value: 'cancelled', label: 'Annulé' }];


    const getStatusBadge = (status) => {
        const statusConfig = {
            active: { label: 'Actif', className: 'bg-success/10 text-success border-success/20' },
            draft: { label: 'Brouillon', className: 'bg-warning/10 text-warning border-warning/20' },
            full: { label: 'Complet', className: 'bg-error/10 text-error border-error/20' },
            cancelled: { label: 'Annulé', className: 'bg-muted text-muted-foreground border-border' }
        };

        const config = statusConfig?.[status] || statusConfig?.draft;
        return (
            <span className={`px-2 py-1 text-xs font-caption rounded-full border ${config?.className}`}>
        {config?.label}
      </span>);

    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fr-MA', {
            style: 'currency',
            currency: 'MAD'
        })?.format(price);
    };

    const formatDate = (dateString) => {
        return new Date(dateString)?.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const handleSelectTrip = (tripId) => {
        setSelectedTrips((prev) =>
            prev?.includes(tripId) ?
                prev?.filter((id) => id !== tripId) :
                [...prev, tripId]
        );
    };

    const handleSelectAll = () => {
        setSelectedTrips(selectedTrips?.length === trips?.length ? [] : trips?.map((trip) => trip?.id));
    };

    const filteredTrips = trips?.filter((trip) => {
        const matchesSearch = trip?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            trip?.destination?.toLowerCase()?.includes(searchTerm?.toLowerCase());
        const matchesStatus = !statusFilter || trip?.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                    <Input
                        type="search"
                        placeholder="Rechercher un voyage..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e?.target?.value)}
                        className="sm:max-w-xs" />

                    <Select
                        options={statusOptions}
                        value={statusFilter}
                        onChange={setStatusFilter}
                        placeholder="Filtrer par statut"
                        className="sm:max-w-xs" />

                </div>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        iconName="Download"
                        iconPosition="left"
                        iconSize={16}>

                        Exporter
                    </Button>
                    <Button
                        variant="default"
                        iconName="Plus"
                        iconPosition="left"
                        iconSize={16}>

                        Nouveau voyage
                    </Button>
                </div>
            </div>
            {/* Bulk Actions */}
            {selectedTrips?.length > 0 &&
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
            <span className="text-sm font-caption text-card-foreground">
              {selectedTrips?.length} voyage(s) sélectionné(s)
            </span>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                                Modifier le statut
                            </Button>
                            <Button variant="outline" size="sm">
                                Modifier les prix
                            </Button>
                            <Button variant="destructive" size="sm">
                                Supprimer
                            </Button>
                        </div>
                    </div>
                </div>
            }
            {/* Desktop Table */}
            <div className="hidden lg:block bg-card rounded-lg border border-border shadow-warm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted">
                        <tr>
                            <th className="text-left p-4">
                                <input
                                    type="checkbox"
                                    checked={selectedTrips?.length === trips?.length}
                                    onChange={handleSelectAll}
                                    className="rounded border-border" />

                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Voyage
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Destination
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Prix
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Dates
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Disponibilité
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Statut
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Actions
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredTrips?.map((trip) =>
                                <tr key={trip?.id} className="border-t border-border hover:bg-muted/50 animate-smooth">
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedTrips?.includes(trip?.id)}
                                            onChange={() => handleSelectTrip(trip?.id)}
                                            className="rounded border-border" />

                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={trip?.image}
                                                    alt={trip?.imageAlt}
                                                    className="w-full h-full object-cover" />

                                            </div>
                                            <div>
                                                <p className="font-body font-medium text-card-foreground">
                                                    {trip?.title}
                                                </p>
                                                <p className="text-sm font-caption text-muted-foreground">
                                                    {trip?.duration}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                    <span className="font-body text-card-foreground">
                      {trip?.destination}
                    </span>
                                    </td>
                                    <td className="p-4">
                    <span className="font-mono font-medium text-card-foreground">
                      {formatPrice(trip?.price)}
                    </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-caption text-card-foreground">
                                            <div>{formatDate(trip?.startDate)}</div>
                                            <div className="text-muted-foreground">
                                                au {formatDate(trip?.endDate)}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-caption">
                                            <div className="text-card-foreground">
                                                {trip?.availability}/{trip?.maxCapacity}
                                            </div>
                                            <div className="text-muted-foreground">
                                                {trip?.bookings} réservé(s)
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        {getStatusBadge(trip?.status)}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center space-x-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                iconName="Eye"
                                                iconSize={16} />

                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                iconName="Edit"
                                                iconSize={16} />

                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                iconName="Trash2"
                                                iconSize={16} />

                                        </div>
                                    </td>
                                </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
                {filteredTrips?.map((trip) =>
                    <div key={trip?.id} className="bg-card rounded-lg border border-border p-4 shadow-warm">
                        <div className="flex items-start space-x-4">
                            <input
                                type="checkbox"
                                checked={selectedTrips?.includes(trip?.id)}
                                onChange={() => handleSelectTrip(trip?.id)}
                                className="mt-1 rounded border-border" />

                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                <Image
                                    src={trip?.image}
                                    alt={trip?.imageAlt}
                                    className="w-full h-full object-cover" />

                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                    <h3 className="font-body font-medium text-card-foreground">
                                        {trip?.title}
                                    </h3>
                                    {getStatusBadge(trip?.status)}
                                </div>
                                <div className="space-y-1 text-sm font-caption text-muted-foreground">
                                    <div className="flex items-center">
                                        <Icon name="MapPin" size={14} className="mr-1" />
                                        {trip?.destination}
                                    </div>
                                    <div className="flex items-center">
                                        <Icon name="Calendar" size={14} className="mr-1" />
                                        {formatDate(trip?.startDate)} - {formatDate(trip?.endDate)}
                                    </div>
                                    <div className="flex items-center">
                                        <Icon name="Users" size={14} className="mr-1" />
                                        {trip?.availability}/{trip?.maxCapacity} places
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                  <span className="font-mono font-medium text-primary">
                    {formatPrice(trip?.price)}
                  </span>
                                    <div className="flex items-center space-x-2">
                                        <Button variant="ghost" size="icon" iconName="Eye" iconSize={16} />
                                        <Button variant="ghost" size="icon" iconName="Edit" iconSize={16} />
                                        <Button variant="ghost" size="icon" iconName="Trash2" iconSize={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between">
                <p className="text-sm font-caption text-muted-foreground">
                    Affichage de {filteredTrips?.length} voyage(s) sur {trips?.length}
                </p>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" iconName="ChevronLeft" iconSize={16}>
                        Précédent
                    </Button>
                    <Button variant="outline" size="sm" iconName="ChevronRight" iconSize={16}>
                        Suivant
                    </Button>
                </div>
            </div>
        </div>);

};

export default TripsManagement;
