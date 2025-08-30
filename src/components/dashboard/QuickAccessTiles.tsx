import { 
  Bed, 
  Droplets, 
  Stethoscope, 
  Truck, 
  Clock, 
  TrendingUp,
  Activity,
  Users
} from 'lucide-react';

const quickAccessItems = [
  {
    title: 'Update ICU',
    subtitle: '8 beds available',
    icon: Bed,
    gradient: 'from-primary to-primary-light',
    href: '/beds'
  },
  {
    title: 'Update Blood',
    subtitle: '12 units needed',
    icon: Droplets,
    gradient: 'from-emergency to-emergency/80',
    href: '/blood'
  },
  {
    title: 'Update Oxygen',
    subtitle: '45 cylinders ready',
    icon: Stethoscope,
    gradient: 'from-success to-success/80',
    href: '/oxygen'
  },
  {
    title: 'Dispatch Ambulance',
    subtitle: '6 units on duty',
    icon: Truck,
    gradient: 'from-info to-info/80',
    href: '/ambulances'
  },
  {
    title: 'View Live Requests',
    subtitle: '3 pending',
    icon: Clock,
    gradient: 'from-warning to-warning/80',
    href: '/requests'
  },
  {
    title: 'Patient Analytics',
    subtitle: 'Weekly report',
    icon: TrendingUp,
    gradient: 'from-purple-500 to-purple-400',
    href: '/reports'
  }
];

export function QuickAccessTiles() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Quick Access</h2>
        <span className="text-sm text-muted-foreground">Tap to navigate</span>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {quickAccessItems.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="quick-tile group"
          >
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className="h-6 w-6 text-white" />
            </div>
            
            <div>
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {item.subtitle}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}