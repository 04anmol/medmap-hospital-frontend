import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Filter, Search, RefreshCw } from 'lucide-react';
import { RequestCard } from '@/components/requests/RequestCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { toast } from '@/hooks/use-toast';

export default function LiveRequests() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const queryClient = useQueryClient();

  const { data: requests = [], isLoading, refetch } = useQuery({
    queryKey: ['live-requests'],
    queryFn: api.getLiveRequests,
    refetchInterval: 10000, // Refetch every 10 seconds
  });

  const acceptMutation = useMutation({
    mutationFn: api.acceptRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['live-requests'] });
      toast({
        title: "Request Accepted",
        description: "The emergency request has been accepted successfully.",
      });
    },
  });

  const handleAccept = (requestId: string) => {
    acceptMutation.mutate(requestId);
  };

  const handleDecline = (requestId: string) => {
    // Mock decline functionality
    toast({
      title: "Request Declined",
      description: "The emergency request has been declined.",
      variant: "destructive",
    });
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || request.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const pendingCount = requests.filter(r => r.status === 'Pending').length;

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="gradient-header rounded-xl p-6">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">
          Live Emergency Requests
        </h1>
        <p className="text-primary-foreground/80">
          {pendingCount} pending requests requiring immediate attention
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <div className="flex rounded-lg p-1 bg-muted">
            {['all', 'pending', 'accepted'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors capitalize ${
                  filterStatus === status
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => refetch()}
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="status-card animate-pulse">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-16 bg-muted rounded-full" />
                    <div className="h-4 w-20 bg-muted rounded" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-3/4 bg-muted rounded" />
                    <div className="h-4 w-1/2 bg-muted rounded" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 w-24 bg-muted rounded" />
                    <div className="h-8 w-24 bg-muted rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="text-center py-12">
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No requests found</h3>
            <p className="text-muted-foreground">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'All emergency requests have been handled'
              }
            </p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              onAccept={handleAccept}
              onDecline={handleDecline}
            />
          ))
        )}
      </div>
    </div>
  );
}