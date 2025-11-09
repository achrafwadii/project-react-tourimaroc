import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ReportsAnalytics = () => {
    const [timeRange, setTimeRange] = useState('month');

    const timeRangeOptions = [
        { value: 'week', label: 'Cette semaine' },
        { value: 'month', label: 'Ce mois' },
        { value: 'quarter', label: 'Ce trimestre' },
        { value: 'year', label: 'Cette année' }
    ];

    const revenueData = [
        { name: 'Jan', revenue: 850000, bookings: 145 },
        { name: 'Fév', revenue: 920000, bookings: 168 },
        { name: 'Mar', revenue: 1100000, bookings: 195 },
        { name: 'Avr', revenue: 980000, bookings: 172 },
        { name: 'Mai', revenue: 1250000, bookings: 220 },
        { name: 'Jun', revenue: 1400000, bookings: 245 },
        { name: 'Jul', revenue: 1650000, bookings: 289 },
        { name: 'Aoû', revenue: 1580000, bookings: 275 },
        { name: 'Sep', revenue: 1320000, bookings: 235 },
        { name: 'Oct', revenue: 1180000, bookings: 210 }
    ];

    const destinationData = [
        { name: 'Marrakech', value: 35, color: 'var(--color-primary)' },
        { name: 'Sahara', value: 25, color: 'var(--color-secondary)' },
        { name: 'Fès', value: 18, color: 'var(--color-accent)' },
        { name: 'Chefchaouen', value: 12, color: 'var(--color-warning)' },
        { name: 'Autres', value: 10, color: 'var(--color-muted-foreground)' }
    ];

    const customerAgeData = [
        { name: '18-25', value: 15 },
        { name: '26-35', value: 35 },
        { name: '36-45', value: 28 },
        { name: '46-55', value: 15 },
        { name: '56+', value: 7 }
    ];

    const monthlyGrowthData = [
        { name: 'Jan', growth: 5.2 },
        { name: 'Fév', growth: 8.1 },
        { name: 'Mar', growth: 19.6 },
        { name: 'Avr', growth: -10.9 },
        { name: 'Mai', growth: 27.6 },
        { name: 'Jun', growth: 12.0 },
        { name: 'Jul', growth: 17.9 },
        { name: 'Aoû', growth: -4.2 },
        { name: 'Sep', growth: -16.5 },
        { name: 'Oct', growth: -10.6 }
    ];

    const keyMetrics = [
        {
            title: "Taux de conversion",
            value: "12.5%",
            change: "+2.1%",
            changeType: "positive",
            icon: "TrendingUp"
        },
        {
            title: "Panier moyen",
            value: "4,850 MAD",
            change: "+5.8%",
            changeType: "positive",
            icon: "DollarSign"
        },
        {
            title: "Taux d\'annulation",
            value: "3.2%",
            change: "-0.8%",
            changeType: "positive",
            icon: "XCircle"
        },
        {
            title: "Satisfaction client",
            value: "4.7/5",
            change: "+0.2",
            changeType: "positive",
            icon: "Star"
        }
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload?.length) {
            return (
                <div className="bg-card border border-border rounded-lg p-3 shadow-warm">
                    <p className="font-body font-medium text-card-foreground">{label}</p>
                    {payload?.map((entry, index) => (
                        <p key={index} className="text-sm font-caption" style={{ color: entry?.color }}>
                            {entry?.name}: {entry?.value}
                            {entry?.name === 'revenue' && ' MAD'}
                            {entry?.name === 'growth' && '%'}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fr-MA', {
            style: 'currency',
            currency: 'MAD',
            minimumFractionDigits: 0
        })?.format(price);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <h2 className="text-2xl font-heading font-bold text-card-foreground">
                    Rapports & Analyses
                </h2>
                <div className="flex gap-3">
                    <Select
                        options={timeRangeOptions}
                        value={timeRange}
                        onChange={setTimeRange}
                        className="sm:max-w-xs"
                    />
                    <Button
                        variant="outline"
                        iconName="Download"
                        iconPosition="left"
                        iconSize={16}
                    >
                        Exporter PDF
                    </Button>
                </div>
            </div>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {keyMetrics?.map((metric, index) => (
                    <div key={index} className="bg-card rounded-lg border border-border p-6 shadow-warm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Icon name={metric?.icon} size={24} className="text-primary" />
                            </div>
                            <div className="flex items-center">
                                <Icon
                                    name={metric?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'}
                                    size={14}
                                    className={metric?.changeType === 'positive' ? 'text-success' : 'text-error'}
                                />
                                <span className={`text-sm font-caption ml-1 ${
                                    metric?.changeType === 'positive' ? 'text-success' : 'text-error'
                                }`}>
                  {metric?.change}
                </span>
                            </div>
                        </div>
                        <h3 className="text-sm font-caption text-muted-foreground mb-1">
                            {metric?.title}
                        </h3>
                        <p className="text-2xl font-mono font-bold text-card-foreground">
                            {metric?.value}
                        </p>
                    </div>
                ))}
            </div>
            {/* Revenue & Bookings Chart */}
            <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-heading font-semibold text-card-foreground">
                        Revenus et Réservations
                    </h3>
                    <div className="flex items-center space-x-4 text-sm font-caption">
                        <div className="flex items-center">
                            <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
                            Revenus (MAD)
                        </div>
                        <div className="flex items-center">
                            <div className="w-3 h-3 bg-secondary rounded-full mr-2"></div>
                            Réservations
                        </div>
                    </div>
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                                axisLine={{ stroke: 'var(--color-border)' }}
                            />
                            <YAxis
                                yAxisId="left"
                                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                                axisLine={{ stroke: 'var(--color-border)' }}
                            />
                            <YAxis
                                yAxisId="right"
                                orientation="right"
                                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                                axisLine={{ stroke: 'var(--color-border)' }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                yAxisId="left"
                                type="monotone"
                                dataKey="revenue"
                                stroke="var(--color-primary)"
                                fill="var(--color-primary)"
                                fillOpacity={0.1}
                                strokeWidth={2}
                            />
                            <Line
                                yAxisId="right"
                                type="monotone"
                                dataKey="bookings"
                                stroke="var(--color-secondary)"
                                strokeWidth={2}
                                dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Destinations Pie Chart */}
                <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
                    <h3 className="text-lg font-heading font-semibold text-card-foreground mb-6">
                        Répartition par Destination
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={destinationData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {destinationData?.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry?.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => [`${value}%`, 'Part']}
                                    contentStyle={{
                                        backgroundColor: 'var(--color-card)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '8px'
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {destinationData?.map((item, index) => (
                            <div key={index} className="flex items-center text-sm font-caption">
                                <div
                                    className="w-3 h-3 rounded-full mr-2"
                                    style={{ backgroundColor: item?.color }}
                                ></div>
                                <span className="text-card-foreground">{item?.name}</span>
                                <span className="ml-auto text-muted-foreground">{item?.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Growth Chart */}
                <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
                    <h3 className="text-lg font-heading font-semibold text-card-foreground mb-6">
                        Croissance Mensuelle
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={monthlyGrowthData}>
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
                                <Line
                                    type="monotone"
                                    dataKey="growth"
                                    stroke="var(--color-accent)"
                                    strokeWidth={3}
                                    dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 5 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            {/* Customer Demographics */}
            <div className="bg-card rounded-lg border border-border p-6 shadow-warm">
                <h3 className="text-lg font-heading font-semibold text-card-foreground mb-6">
                    Démographie des Clients
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {customerAgeData?.map((age, index) => (
                        <div key={index} className="text-center p-4 bg-muted rounded-lg">
                            <div className="text-2xl font-mono font-bold text-primary mb-1">
                                {age?.value}%
                            </div>
                            <div className="text-sm font-caption text-muted-foreground">
                                {age?.name} ans
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Export Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                    variant="outline"
                    iconName="FileText"
                    iconPosition="left"
                    iconSize={16}
                >
                    Rapport détaillé
                </Button>
                <Button
                    variant="outline"
                    iconName="BarChart3"
                    iconPosition="left"
                    iconSize={16}
                >
                    Analyse comparative
                </Button>
                <Button
                    variant="outline"
                    iconName="Calendar"
                    iconPosition="left"
                    iconSize={16}
                >
                    Rapport mensuel
                </Button>
            </div>
        </div>
    );
};

export default ReportsAnalytics;
