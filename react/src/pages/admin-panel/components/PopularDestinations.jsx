import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PopularDestinations = () => {
    const data = [
        { name: 'Marrakech', bookings: 245, revenue: 1250000 },
        { name: 'Sahara', bookings: 189, revenue: 980000 },
        { name: 'Fès', bookings: 156, revenue: 720000 },
        { name: 'Chefchaouen', bookings: 134, revenue: 650000 },
        { name: 'Essaouira', bookings: 98, revenue: 480000 },
        { name: 'Atlas', bookings: 87, revenue: 420000 }
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload?.length) {
            return (
                <div className="bg-card border border-border rounded-lg p-3 shadow-warm">
                    <p className="font-body font-medium text-card-foreground">{label}</p>
                    <p className="text-sm font-caption text-primary">
                        Réservations: {payload?.[0]?.value}
                    </p>
                    <p className="text-sm font-caption text-success">
                        Revenus: {new Intl.NumberFormat('fr-MA', {
                        style: 'currency',
                        currency: 'MAD'
                    })?.format(payload?.[0]?.payload?.revenue)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-heading font-semibold text-card-foreground">
                    Destinations populaires
                </h3>
                <select className="text-sm font-caption border border-border rounded-md px-3 py-1 bg-background">
                    <option>Ce mois</option>
                    <option>3 derniers mois</option>
                    <option>Cette année</option>
                </select>
            </div>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis
                            dataKey="name"
                            tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                            axisLine={{ stroke: 'var(--color-border)' }}
                        />
                        <YAxis
                            tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                            axisLine={{ stroke: 'var(--color-border)' }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar
                            dataKey="bookings"
                            fill="var(--color-primary)"
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-4">
                {data?.slice(0, 3)?.map((destination, index) => (
                    <div key={destination?.name} className="text-center p-3 bg-muted rounded-lg">
                        <div className="flex items-center justify-center mb-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-500'
              }`}>
                {index + 1}
              </span>
                        </div>
                        <p className="text-sm font-body font-medium text-card-foreground">
                            {destination?.name}
                        </p>
                        <p className="text-xs font-caption text-muted-foreground">
                            {destination?.bookings} réservations
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PopularDestinations;
