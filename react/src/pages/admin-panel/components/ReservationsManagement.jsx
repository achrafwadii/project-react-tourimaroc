import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ReservationsManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedReservations, setSelectedReservations] = useState([]);

    const reservations = [
        {
            id: "TM-2024-001",
            customerName: "Marie Dubois",
            customerEmail: "marie.dubois@email.com",
            tripTitle: "Marrakech Impériale - 7 jours",
            destination: "Marrakech",
            bookingDate: "2024-10-28",
            travelDate: "2024-11-15",
            guests: 2,
            totalAmount: 9000,
            paymentStatus: "paid",
            bookingStatus: "confirmed",
            paymentMethod: "Carte bancaire"
        },
        {
            id: "TM-2024-002",
            customerName: "Ahmed Benali",
            customerEmail: "ahmed.benali@email.com",
            tripTitle: "Désert du Sahara - 3 jours",
            destination: "Merzouga",
            bookingDate: "2024-10-29",
            travelDate: "2024-11-20",
            guests: 4,
            totalAmount: 11200,
            paymentStatus: "paid",
            bookingStatus: "confirmed",
            paymentMethod: "Virement bancaire"
        },
        {
            id: "TM-2024-003",
            customerName: "Sophie Martin",
            customerEmail: "sophie.martin@email.com",
            tripTitle: "Chefchaouen & Fès - 5 jours",
            destination: "Chefchaouen",
            bookingDate: "2024-10-30",
            travelDate: "2024-12-01",
            guests: 2,
            totalAmount: 7500,
            paymentStatus: "pending",
            bookingStatus: "pending",
            paymentMethod: "Carte bancaire"
        },
        {
            id: "TM-2024-004",
            customerName: "Karim Alaoui",
            customerEmail: "karim.alaoui@email.com",
            tripTitle: "Atlas Mountains Trek",
            destination: "Haut Atlas",
            bookingDate: "2024-10-25",
            travelDate: "2024-11-25",
            guests: 1,
            totalAmount: 3200,
            paymentStatus: "refunded",
            bookingStatus: "cancelled",
            paymentMethod: "Carte bancaire"
        },
        {
            id: "TM-2024-005",
            customerName: "Elena Rodriguez",
            customerEmail: "elena.rodriguez@email.com",
            tripTitle: "Essaouira Côtière - 4 jours",
            destination: "Essaouira",
            bookingDate: "2024-10-31",
            travelDate: "2024-12-10",
            guests: 3,
            totalAmount: 8700,
            paymentStatus: "paid",
            bookingStatus: "confirmed",
            paymentMethod: "PayPal"
        }
    ];

    const statusOptions = [
        { value: '', label: 'Tous les statuts' },
        { value: 'confirmed', label: 'Confirmé' },
        { value: 'pending', label: 'En attente' },
        { value: 'cancelled', label: 'Annulé' },
        { value: 'completed', label: 'Terminé' }
    ];

    const paymentStatusOptions = [
        { value: '', label: 'Tous les paiements' },
        { value: 'paid', label: 'Payé' },
        { value: 'pending', label: 'En attente' },
        { value: 'refunded', label: 'Remboursé' },
        { value: 'failed', label: 'Échoué' }
    ];

    const getStatusBadge = (status, type = 'booking') => {
        const statusConfigs = {
            booking: {
                confirmed: { label: 'Confirmé', className: 'bg-success/10 text-success border-success/20' },
                pending: { label: 'En attente', className: 'bg-warning/10 text-warning border-warning/20' },
                cancelled: { label: 'Annulé', className: 'bg-error/10 text-error border-error/20' },
                completed: { label: 'Terminé', className: 'bg-accent/10 text-accent border-accent/20' }
            },
            payment: {
                paid: { label: 'Payé', className: 'bg-success/10 text-success border-success/20' },
                pending: { label: 'En attente', className: 'bg-warning/10 text-warning border-warning/20' },
                refunded: { label: 'Remboursé', className: 'bg-accent/10 text-accent border-accent/20' },
                failed: { label: 'Échoué', className: 'bg-error/10 text-error border-error/20' }
            }
        };

        const config = statusConfigs?.[type]?.[status] || statusConfigs?.[type]?.pending;
        return (
            <span className={`px-2 py-1 text-xs font-caption rounded-full border ${config?.className}`}>
        {config?.label}
      </span>
        );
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

    const handleSelectReservation = (reservationId) => {
        setSelectedReservations(prev =>
            prev?.includes(reservationId)
                ? prev?.filter(id => id !== reservationId)
                : [...prev, reservationId]
        );
    };

    const handleSelectAll = () => {
        setSelectedReservations(
            selectedReservations?.length === reservations?.length
                ? []
                : reservations?.map(reservation => reservation?.id)
        );
    };

    const filteredReservations = reservations?.filter(reservation => {
        const matchesSearch = reservation?.customerName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            reservation?.customerEmail?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            reservation?.id?.toLowerCase()?.includes(searchTerm?.toLowerCase());
        const matchesStatus = !statusFilter || reservation?.bookingStatus === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                    <Input
                        type="search"
                        placeholder="Rechercher une réservation..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e?.target?.value)}
                        className="sm:max-w-xs"
                    />
                    <Select
                        options={statusOptions}
                        value={statusFilter}
                        onChange={setStatusFilter}
                        placeholder="Filtrer par statut"
                        className="sm:max-w-xs"
                    />
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        iconName="Download"
                        iconPosition="left"
                        iconSize={16}
                    >
                        Exporter
                    </Button>
                    <Button
                        variant="outline"
                        iconName="Mail"
                        iconPosition="left"
                        iconSize={16}
                    >
                        Envoyer emails
                    </Button>
                </div>
            </div>
            {/* Bulk Actions */}
            {selectedReservations?.length > 0 && (
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
            <span className="text-sm font-caption text-card-foreground">
              {selectedReservations?.length} réservation(s) sélectionnée(s)
            </span>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                                Confirmer
                            </Button>
                            <Button variant="outline" size="sm">
                                Envoyer rappel
                            </Button>
                            <Button variant="destructive" size="sm">
                                Annuler
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            {/* Desktop Table */}
            <div className="hidden lg:block bg-card rounded-lg border border-border shadow-warm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted">
                        <tr>
                            <th className="text-left p-4">
                                <input
                                    type="checkbox"
                                    checked={selectedReservations?.length === reservations?.length}
                                    onChange={handleSelectAll}
                                    className="rounded border-border"
                                />
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Référence
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Client
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Voyage
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Date voyage
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Voyageurs
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Montant
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Paiement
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
                        {filteredReservations?.map((reservation) => (
                            <tr key={reservation?.id} className="border-t border-border hover:bg-muted/50 animate-smooth">
                                <td className="p-4">
                                    <input
                                        type="checkbox"
                                        checked={selectedReservations?.includes(reservation?.id)}
                                        onChange={() => handleSelectReservation(reservation?.id)}
                                        className="rounded border-border"
                                    />
                                </td>
                                <td className="p-4">
                    <span className="font-mono text-sm text-card-foreground">
                      {reservation?.id}
                    </span>
                                </td>
                                <td className="p-4">
                                    <div>
                                        <p className="font-body font-medium text-card-foreground">
                                            {reservation?.customerName}
                                        </p>
                                        <p className="text-sm font-caption text-muted-foreground">
                                            {reservation?.customerEmail}
                                        </p>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div>
                                        <p className="font-body text-card-foreground">
                                            {reservation?.tripTitle}
                                        </p>
                                        <p className="text-sm font-caption text-muted-foreground">
                                            {reservation?.destination}
                                        </p>
                                    </div>
                                </td>
                                <td className="p-4">
                    <span className="font-caption text-card-foreground">
                      {formatDate(reservation?.travelDate)}
                    </span>
                                </td>
                                <td className="p-4">
                    <span className="font-body text-card-foreground">
                      {reservation?.guests}
                    </span>
                                </td>
                                <td className="p-4">
                    <span className="font-mono font-medium text-card-foreground">
                      {formatPrice(reservation?.totalAmount)}
                    </span>
                                </td>
                                <td className="p-4">
                                    {getStatusBadge(reservation?.paymentStatus, 'payment')}
                                </td>
                                <td className="p-4">
                                    {getStatusBadge(reservation?.bookingStatus, 'booking')}
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            iconName="Eye"
                                            iconSize={16}
                                        />
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            iconName="Edit"
                                            iconSize={16}
                                        />
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            iconName="Mail"
                                            iconSize={16}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
                {filteredReservations?.map((reservation) => (
                    <div key={reservation?.id} className="bg-card rounded-lg border border-border p-4 shadow-warm">
                        <div className="flex items-start space-x-4">
                            <input
                                type="checkbox"
                                checked={selectedReservations?.includes(reservation?.id)}
                                onChange={() => handleSelectReservation(reservation?.id)}
                                className="mt-1 rounded border-border"
                            />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-body font-medium text-card-foreground">
                                            {reservation?.customerName}
                                        </h3>
                                        <p className="text-sm font-mono text-muted-foreground">
                                            {reservation?.id}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        {getStatusBadge(reservation?.bookingStatus, 'booking')}
                                        {getStatusBadge(reservation?.paymentStatus, 'payment')}
                                    </div>
                                </div>
                                <div className="space-y-1 text-sm font-caption text-muted-foreground">
                                    <div className="flex items-center">
                                        <Icon name="MapPin" size={14} className="mr-1" />
                                        {reservation?.tripTitle}
                                    </div>
                                    <div className="flex items-center">
                                        <Icon name="Calendar" size={14} className="mr-1" />
                                        {formatDate(reservation?.travelDate)}
                                    </div>
                                    <div className="flex items-center">
                                        <Icon name="Users" size={14} className="mr-1" />
                                        {reservation?.guests} voyageur(s)
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                  <span className="font-mono font-medium text-primary">
                    {formatPrice(reservation?.totalAmount)}
                  </span>
                                    <div className="flex items-center space-x-2">
                                        <Button variant="ghost" size="icon" iconName="Eye" iconSize={16} />
                                        <Button variant="ghost" size="icon" iconName="Edit" iconSize={16} />
                                        <Button variant="ghost" size="icon" iconName="Mail" iconSize={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between">
                <p className="text-sm font-caption text-muted-foreground">
                    Affichage de {filteredReservations?.length} réservation(s) sur {reservations?.length}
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
        </div>
    );
};

export default ReservationsManagement;
