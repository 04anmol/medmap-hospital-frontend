import { Clock, User, Bed, Droplets, Truck } from 'lucide-react';

const mockActivities = [
  {
    id: '1',
    type: 'bed_update',
    icon: Bed,
    message: 'ICU-05 marked as available',
    user: 'Dr. Sarah Johnson',
    timestamp: '2 minutes ago',
    color: 'text-success'
  },
  {
    id: '2',
    type: 'blood_request',
    icon: Droplets,
    message: 'O- blood requested for surgery',
    user: 'Blood Bank Staff',
    timestamp: '5 minutes ago',
    color: 'text-emergency'
  },
  {
    id: '3',
    type: 'ambulance_dispatch',
    icon: Truck,
    message: 'AMB-003 dispatched to emergency',
    user: 'Dispatch Center',
    timestamp: '8 minutes ago',
    color: 'text-info'
  },
  {
    id: '4',
    type: 'patient_intake',
    icon: User,
    message: 'New patient admitted to Cardiology',
    user: 'ER Staff',
    timestamp: '12 minutes ago',
    color: 'text-primary'
  },
  {
    id: '5',
    type: 'bed_update',
    icon: Bed,
    message: 'ER-02 cleaning completed',
    user: 'Housekeeping',
    timestamp: '15 minutes ago',
    color: 'text-success'
  }
];

export function ActivityFeed() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      
      <div className="status-card">
        <div className="space-y-4">
          {mockActivities.map((activity, index) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`h-8 w-8 rounded-lg bg-background border border-border flex items-center justify-center`}>
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{activity.message}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground">{activity.user}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}