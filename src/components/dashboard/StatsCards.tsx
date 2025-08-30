import { useQuery } from '@tanstack/react-query';
import { 
  Bed, 
  Activity, 
  Stethoscope, 
  Droplets, 
  Truck, 
  Clock 
} from 'lucide-react';
import { api } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

export function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: api.getDashboardStats,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const statsItems = [
    {
      title: 'ICU Beds',
      value: stats.icuBeds.available,
      total: stats.icuBeds.total,
      icon: Bed,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Ventilators',
      value: stats.ventilators.available,
      total: stats.ventilators.total,
      icon: Activity,
      color: 'text-info',
      bgColor: 'bg-info/10'
    },
    {
      title: 'Oxygen Supply',
      value: stats.oxygenCylinders.available,
      total: stats.oxygenCylinders.total,
      icon: Stethoscope,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'Blood Units',
      value: Object.values(stats.bloodUnits).reduce((a, b) => a + b, 0),
      total: 'Total',
      icon: Droplets,
      color: 'text-emergency',
      bgColor: 'bg-emergency/10'
    },
    {
      title: 'Ambulances',
      value: stats.ambulances.onDuty,
      total: stats.ambulances.total,
      icon: Truck,
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Avg Response',
      value: `${stats.averageResponseTime}`,
      total: 'mins',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {statsItems.map((item) => (
        <div key={item.title} className="status-card group">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">{item.title}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">
                  {item.value}
                </span>
                <span className="text-sm text-muted-foreground">
                  {typeof item.total === 'number' ? `/${item.total}` : item.total}
                </span>
              </div>
            </div>
            
            <div className={`h-10 w-10 rounded-lg ${item.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}