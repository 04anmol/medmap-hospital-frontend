import { StatsCards } from '@/components/dashboard/StatsCards';
import { QuickAccessTiles } from '@/components/dashboard/QuickAccessTiles';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="gradient-header rounded-xl p-6 text-center">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">
          Hospital Dashboard
        </h1>
        <p className="text-primary-foreground/80 text-sm lg:text-base">
          Real-time overview of hospital operations and resources
        </p>
      </div>

      {/* Stats Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Current Status</h2>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
        <StatsCards />
      </div>

      {/* Quick Access */}
      <QuickAccessTiles />

      {/* Activity Feed */}
      <ActivityFeed />

      {/* Emergency Actions */}
      <div className="status-card">
        <h3 className="font-semibold text-foreground mb-4">Emergency Actions</h3>
        <div className="space-y-3">
          <button className="emergency-cta w-full text-left">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Declare Emergency Status</p>
                <p className="text-sm opacity-90">Alert all departments and staff</p>
              </div>
              <div className="h-6 w-6 bg-emergency-foreground/20 rounded-full flex items-center justify-center">
                →
              </div>
            </div>
          </button>
          
          <button className="w-full p-4 bg-card border border-border/50 rounded-xl text-left hover:bg-accent transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Request External Support</p>
                <p className="text-sm text-muted-foreground">Contact nearby hospitals for assistance</p>
              </div>
              <div className="h-6 w-6 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                →
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}