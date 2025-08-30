import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Clock, 
  Map, 
  Bed, 
  Droplets, 
  Stethoscope,
  Truck,
  UserPlus,
  BarChart3,
  Settings,
  FileText,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  onClose?: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Live Requests', href: '/requests', icon: Clock },
  { name: 'Map & Tracking', href: '/map', icon: Map },
  { name: 'Beds & ICU', href: '/beds', icon: Bed },
  { name: 'Blood Bank', href: '/blood', icon: Droplets },
  { name: 'Oxygen & Equipment', href: '/oxygen', icon: Stethoscope },
  { name: 'Ambulances', href: '/ambulances', icon: Truck },
  { name: 'Patient Intake', href: '/patients', icon: UserPlus },
  { name: 'Reports & Analytics', href: '/reports', icon: BarChart3 },
  { name: 'Settings & Staff', href: '/settings', icon: Settings },
  { name: 'Audit Log', href: '/audit', icon: FileText },
];

export function Sidebar({ onClose }: SidebarProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn(
      "flex flex-col bg-card border-r border-border h-screen transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <div className="h-4 w-4 bg-primary-foreground rounded-sm" />
              </div>
              <span className="font-semibold text-foreground">MedMap</span>
            </div>
          )}
          
          {/* Mobile close button */}
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                "hover:bg-accent hover:text-accent-foreground press-effect",
                isActive
                  ? "bg-gradient-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5 flex-shrink-0")} />
              {!collapsed && <span className="font-medium">{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse toggle (desktop only) */}
      {!onClose && (
        <div className="p-2 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed(!collapsed)}
            className="w-full justify-start"
          >
            <LayoutDashboard className="h-4 w-4" />
            {!collapsed && <span className="ml-2">Collapse</span>}
          </Button>
        </div>
      )}
    </div>
  );
}