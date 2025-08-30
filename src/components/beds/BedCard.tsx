import { Bed as BedIcon, Activity, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Bed } from '@/lib/types';
import { cn } from '@/lib/utils';

interface BedCardProps {
  bed: Bed;
  onStatusChange: (bedId: string, status: Bed['status']) => void;
}

const statusConfig = {
  Available: {
    color: 'bg-success/10 text-success border-success/30',
    icon: '✓',
    actions: ['Occupied', 'Cleaning', 'Blocked']
  },
  Occupied: {
    color: 'bg-emergency/10 text-emergency border-emergency/30',
    icon: '👤',
    actions: ['Available', 'Cleaning']
  },
  Cleaning: {
    color: 'bg-warning/10 text-warning border-warning/30',
    icon: '🧹',
    actions: ['Available', 'Blocked']
  },
  Blocked: {
    color: 'bg-muted text-muted-foreground border-border',
    icon: '🚫',
    actions: ['Available', 'Cleaning']
  }
};

export function BedCard({ bed, onStatusChange }: BedCardProps) {
  const config = statusConfig[bed.status];

  return (
    <div className="status-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <BedIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{bed.number}</h3>
            <p className="text-sm text-muted-foreground">Department ICU</p>
          </div>
        </div>
        
        <div className={cn('pill border', config.color)}>
          <span className="mr-1">{config.icon}</span>
          {bed.status}
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <span className={bed.hasVentilator ? 'text-success' : 'text-muted-foreground'}>
            {bed.hasVentilator ? 'Ventilator' : 'No Ventilator'}
          </span>
        </div>
        
        {bed.patientId && (
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">Patient #{bed.patientId}</span>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Quick Actions
        </p>
        <div className="flex flex-wrap gap-2">
          {config.actions.map((action) => (
            <Button
              key={action}
              variant="outline"
              size="sm"
              onClick={() => onStatusChange(bed.id, action as Bed['status'])}
              className="text-xs"
            >
              Mark as {action}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}