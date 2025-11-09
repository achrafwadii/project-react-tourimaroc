import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UsersManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedUsers, setSelectedUsers] = useState([]);

    const users = [
        {
            id: 1,
            firstName: "Marie",
            lastName: "Dubois",
            email: "marie.dubois@email.com",
            phone: "+33 6 12 34 56 78",
            role: "user",
            status: "active",
            registrationDate: "2024-09-15",
            lastLogin: "2024-10-30",
            totalBookings: 3,
            totalSpent: 18500,
            avatar: "https://images.unsplash.com/photo-1644335326474-544fbcf8855f",
            avatarAlt: "Portrait professionnel d\'une femme aux cheveux châtains courts portant un blazer bleu marine"
        },
        {
            id: 2,
            firstName: "Ahmed",
            lastName: "Benali",
            email: "ahmed.benali@email.com",
            phone: "+212 6 12 34 56 78",
            role: "user",
            status: "active",
            registrationDate: "2024-08-22",
            lastLogin: "2024-10-29",
            totalBookings: 5,
            totalSpent: 24300,
            avatar: "https://images.unsplash.com/photo-1723931619238-8d53d584ee10",
            avatarAlt: "Portrait professionnel d\'un homme d\'origine maghrébine avec une barbe soignée portant une chemise blanche"
        },
        {
            id: 3,
            firstName: "Sophie",
            lastName: "Martin",
            email: "sophie.martin@email.com",
            phone: "+33 6 98 76 54 32",
            role: "user",
            status: "pending",
            registrationDate: "2024-10-28",
            lastLogin: "2024-10-30",
            totalBookings: 1,
            totalSpent: 7500,
            avatar: "https://images.unsplash.com/photo-1682887101248-bd942bfb98b3",
            avatarAlt: "Portrait d\'une jeune femme blonde aux yeux bleus portant un pull rose pastel"
        },
        {
            id: 4,
            firstName: "Karim",
            lastName: "Alaoui",
            email: "karim.alaoui@email.com",
            phone: "+212 6 87 65 43 21",
            role: "user",
            status: "inactive",
            registrationDate: "2024-07-10",
            lastLogin: "2024-09-15",
            totalBookings: 2,
            totalSpent: 8900,
            avatar: "https://images.unsplash.com/photo-1726597394681-3b55591d8f2a",
            avatarAlt: "Portrait d\'un homme marocain avec des cheveux noirs courts portant une veste en cuir marron"
        },
        {
            id: 5,
            firstName: "Elena",
            lastName: "Rodriguez",
            email: "elena.rodriguez@email.com",
            phone: "+34 6 11 22 33 44",
            role: "admin",
            status: "active",
            registrationDate: "2024-01-15",
            lastLogin: "2024-10-31",
            totalBookings: 0,
            totalSpent: 0,
            avatar: "https://images.unsplash.com/photo-1608875848903-06eec0bd71e2",
            avatarAlt: "Portrait professionnel d\'une femme hispanique aux cheveux bruns longs portant un tailleur gris"
        },
        {
            id: 6,
            firstName: "Jean",
            lastName: "Dupont",
            email: "jean.dupont@email.com",
            phone: "+33 6 55 44 33 22",
            role: "user",
            status: "suspended",
            registrationDate: "2024-06-05",
            lastLogin: "2024-08-20",
            totalBookings: 1,
            totalSpent: 3200,
            avatar: "https://images.unsplash.com/photo-1633625718476-77ac7f2c51a1",
            avatarAlt: "Portrait d\'un homme français d\'âge moyen avec des cheveux gris et des lunettes portant une chemise bleue"
        }];


    const roleOptions = [
        { value: '', label: 'Tous les rôles' },
        { value: 'user', label: 'Utilisateur' },
        { value: 'admin', label: 'Administrateur' }];


    const statusOptions = [
        { value: '', label: 'Tous les statuts' },
        { value: 'active', label: 'Actif' },
        { value: 'pending', label: 'En attente' },
        { value: 'inactive', label: 'Inactif' },
        { value: 'suspended', label: 'Suspendu' }];


    const getStatusBadge = (status) => {
        const statusConfig = {
            active: { label: 'Actif', className: 'bg-success/10 text-success border-success/20' },
            pending: { label: 'En attente', className: 'bg-warning/10 text-warning border-warning/20' },
            inactive: { label: 'Inactif', className: 'bg-muted text-muted-foreground border-border' },
            suspended: { label: 'Suspendu', className: 'bg-error/10 text-error border-error/20' }
        };

        const config = statusConfig?.[status] || statusConfig?.pending;
        return (
            <span className={`px-2 py-1 text-xs font-caption rounded-full border ${config?.className}`}>
        {config?.label}
      </span>);

    };

    const getRoleBadge = (role) => {
        const roleConfig = {
            user: { label: 'Utilisateur', className: 'bg-accent/10 text-accent border-accent/20' },
            admin: { label: 'Admin', className: 'bg-primary/10 text-primary border-primary/20' }
        };

        const config = roleConfig?.[role] || roleConfig?.user;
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

    const handleSelectUser = (userId) => {
        setSelectedUsers((prev) =>
            prev?.includes(userId) ?
                prev?.filter((id) => id !== userId) :
                [...prev, userId]
        );
    };

    const handleSelectAll = () => {
        setSelectedUsers(selectedUsers?.length === users?.length ? [] : users?.map((user) => user?.id));
    };

    const filteredUsers = users?.filter((user) => {
        const matchesSearch = user?.firstName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            user?.lastName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
            user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase());
        const matchesRole = !roleFilter || user?.role === roleFilter;
        const matchesStatus = !statusFilter || user?.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                    <Input
                        type="search"
                        placeholder="Rechercher un utilisateur..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e?.target?.value)}
                        className="sm:max-w-xs" />

                    <Select
                        options={roleOptions}
                        value={roleFilter}
                        onChange={setRoleFilter}
                        placeholder="Filtrer par rôle"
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
                        iconName="UserPlus"
                        iconPosition="left"
                        iconSize={16}>

                        Nouvel utilisateur
                    </Button>
                </div>
            </div>
            {/* Bulk Actions */}
            {selectedUsers?.length > 0 &&
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <div className="flex items-center justify-between">
            <span className="text-sm font-caption text-card-foreground">
              {selectedUsers?.length} utilisateur(s) sélectionné(s)
            </span>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                                Activer
                            </Button>
                            <Button variant="outline" size="sm">
                                Suspendre
                            </Button>
                            <Button variant="outline" size="sm">
                                Envoyer email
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
                                    checked={selectedUsers?.length === users?.length}
                                    onChange={handleSelectAll}
                                    className="rounded border-border" />

                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Utilisateur
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Contact
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Rôle
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Statut
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Inscription
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Réservations
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Total dépensé
                            </th>
                            <th className="text-left p-4 text-sm font-caption font-medium text-muted-foreground">
                                Actions
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredUsers?.map((user) =>
                                <tr key={user?.id} className="border-t border-border hover:bg-muted/50 animate-smooth">
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedUsers?.includes(user?.id)}
                                            onChange={() => handleSelectUser(user?.id)}
                                            className="rounded border-border" />

                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                                                <img
                                                    src={user?.avatar}
                                                    alt={user?.avatarAlt}
                                                    className="w-full h-full object-cover" />

                                            </div>
                                            <div>
                                                <p className="font-body font-medium text-card-foreground">
                                                    {user?.firstName} {user?.lastName}
                                                </p>
                                                <p className="text-sm font-caption text-muted-foreground">
                                                    ID: {user?.id}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-caption">
                                            <div className="text-card-foreground">{user?.email}</div>
                                            <div className="text-muted-foreground">{user?.phone}</div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        {getRoleBadge(user?.role)}
                                    </td>
                                    <td className="p-4">
                                        {getStatusBadge(user?.status)}
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-caption">
                                            <div className="text-card-foreground">
                                                {formatDate(user?.registrationDate)}
                                            </div>
                                            <div className="text-muted-foreground">
                                                Dernière connexion: {formatDate(user?.lastLogin)}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                    <span className="font-body text-card-foreground">
                      {user?.totalBookings}
                    </span>
                                    </td>
                                    <td className="p-4">
                    <span className="font-mono font-medium text-card-foreground">
                      {formatPrice(user?.totalSpent)}
                    </span>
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
                                                iconName="Mail"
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
                {filteredUsers?.map((user) =>
                    <div key={user?.id} className="bg-card rounded-lg border border-border p-4 shadow-warm">
                        <div className="flex items-start space-x-4">
                            <input
                                type="checkbox"
                                checked={selectedUsers?.includes(user?.id)}
                                onChange={() => handleSelectUser(user?.id)}
                                className="mt-1 rounded border-border" />

                            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                <img
                                    src={user?.avatar}
                                    alt={user?.avatarAlt}
                                    className="w-full h-full object-cover" />

                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-body font-medium text-card-foreground">
                                            {user?.firstName} {user?.lastName}
                                        </h3>
                                        <p className="text-sm font-caption text-muted-foreground">
                                            {user?.email}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        {getRoleBadge(user?.role)}
                                        {getStatusBadge(user?.status)}
                                    </div>
                                </div>
                                <div className="space-y-1 text-sm font-caption text-muted-foreground">
                                    <div className="flex items-center">
                                        <Icon name="Phone" size={14} className="mr-1" />
                                        {user?.phone}
                                    </div>
                                    <div className="flex items-center">
                                        <Icon name="Calendar" size={14} className="mr-1" />
                                        Inscrit le {formatDate(user?.registrationDate)}
                                    </div>
                                    <div className="flex items-center">
                                        <Icon name="ShoppingBag" size={14} className="mr-1" />
                                        {user?.totalBookings} réservation(s)
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                  <span className="font-mono font-medium text-primary">
                    {formatPrice(user?.totalSpent)}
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
                )}
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between">
                <p className="text-sm font-caption text-muted-foreground">
                    Affichage de {filteredUsers?.length} utilisateur(s) sur {users?.length}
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

export default UsersManagement;
