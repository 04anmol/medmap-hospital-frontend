import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Filter, Search, Plus } from 'lucide-react';
import { BedCard } from '@/components/beds/BedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { Bed } from '@/lib/types';
import { toast } from '@/hooks/use-toast';

export default function BedsICU() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const queryClient = useQueryClient();

  const { data: beds = [], isLoading } = useQuery({
    queryKey: ['beds'],
    queryFn: api.getBeds,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ bedId, status }: { bedId: string; status: Bed['status'] }) =>
      api.updateBedStatus(bedId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['beds'] });
      toast({
        title: "Bed Status Updated",
        description: "The bed status has been updated successfully.",
      });
    },
  });

  const handleStatusChange = (bedId: string, status: Bed['status']) => {
    updateStatusMutation.mutate({ bedId, status });
  };

  const filteredBeds = beds.filter(bed => {
    const matchesSearch = bed.number.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || bed.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    available: beds.filter(b => b.status === 'Available').length,
    occupied: beds.filter(b => b.status === 'Occupied').length,
    cleaning: beds.filter(b => b.status === 'Cleaning').length,
    blocked: beds.filter(b => b.status === 'Blocked').length,
  };

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="gradient-header rounded-xl p-6">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">
          Beds & ICU Management
        </h1>
        <p className="text-primary-foreground/80">
          {statusCounts.available} beds available • {statusCounts.occupied} occupied • {beds.length} total
        </p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="status-card text-center">
          <div className="text-2xl font-bold text-success">{statusCounts.available}</div>
          <div className="text-sm text-muted-foreground">Available</div>
        </div>
        <div className="status-card text-center">
          <div className="text-2xl font-bold text-emergency">{statusCounts.occupied}</div>
          <div className="text-sm text-muted-foreground">Occupied</div>
        </div>
        <div className="status-card text-center">
          <div className="text-2xl font-bold text-warning">{statusCounts.cleaning}</div>
          <div className="text-sm text-muted-foreground">Cleaning</div>
        </div>
        <div className="status-card text-center">
          <div className="text-2xl font-bold text-muted-foreground">{statusCounts.blocked}</div>
          <div className="text-sm text-muted-foreground">Blocked</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by bed number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <div className="flex rounded-lg p-1 bg-muted">
            {['all', 'available', 'occupied', 'cleaning', 'blocked'].map((status) => (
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
          
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Bed
          </Button>
        </div>
      </div>

      {/* Beds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="status-card animate-pulse">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-muted rounded-lg" />
                  <div className="space-y-2">
                    <div className="h-4 w-20 bg-muted rounded" />
                    <div className="h-3 w-16 bg-muted rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-full bg-muted rounded" />
                  <div className="h-8 w-24 bg-muted rounded" />
                </div>
              </div>
            </div>
          ))
        ) : filteredBeds.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No beds found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          filteredBeds.map((bed) => (
            <BedCard
              key={bed.id}
              bed={bed}
              onStatusChange={handleStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}