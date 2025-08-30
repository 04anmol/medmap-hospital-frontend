import { Clock, MapPin, User, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiveRequest } from '@/lib/types';
import { cn } from '@/lib/utils';

interface RequestCardProps {
  request: LiveRequest;
  onAccept: (id: string) => void;
  onDecline: (id: string) => void;
}

const priorityColors = {
  Low: 'pill-info',
  Medium: 'pill-primary', 
  High: 'pill-emergency',
  Critical: 'bg-emergency text-emergency-foreground animate-pulse'
};

export function RequestCard({ request, onAccept, onDecline }: RequestCardProps) {
  const timeAgo = Math.floor((Date.now() - new Date(request.timestamp).getTime()) / 1000 / 60);
  
  return (
    <div className="status-card">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={cn('pill', priorityColors[request.priority])}>
            {request.priority}
          </span>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{timeAgo}m ago</span>
          </div>
        </div>
        
        {request.status === 'Pending' && (
          <div className="flex items-center gap-1 text-sm">
            <div className="h-2 w-2 bg-warning rounded-full animate-pulse" />
            <span className="text-warning font-medium">Respond in 2:00</span>
          </div>
        )}
      </div>

      {/* Patient Info */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-3">
          <User className="h-4 w-4 text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">{request.patient.name}</p>
            <p className="text-sm text-muted-foreground">
              Age: {request.patient.age} • Blood Type: {request.patient.bloodType}
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm text-foreground">{request.location.address}</p>
            {request.eta && (
              <p className="text-sm text-success font-medium">ETA: {request.eta} minutes</p>
            )}
          </div>
        </div>
      </div>

      {/* Requested Resources */}
      <div className="mb-4">
        <p className="text-sm font-medium text-foreground mb-2">Requested Resources:</p>
        <div className="flex flex-wrap gap-2">
          {request.requestedResources.map((resource, index) => (
            <span key={index} className="pill-primary">
              {resource}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      {request.status === 'Pending' ? (
        <div className="flex gap-3">
          <Button 
            onClick={() => onAccept(request.id)}
            className="flex-1 bg-gradient-success text-success-foreground hover:opacity-90"
          >
            Accept Request
          </Button>
          <Button 
            variant="outline" 
            onClick={() => onDecline(request.id)}
            className="px-6"
          >
            Decline
          </Button>
          <Button variant="outline" size="icon">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <span className="pill-success">
            {request.status}
          </span>
          {request.assignedAmbulance && (
            <span className="text-sm text-muted-foreground">
              Ambulance: {request.assignedAmbulance}
            </span>
          )}
        </div>
      )}
    </div>
  );
}