// Mock API layer with in-memory data and WebSocket-like event emitter

import { 
  Hospital, Department, Bed, BloodUnit, OxygenStock, 
  Ambulance, LiveRequest, Staff, AuditLog, DashboardStats 
} from './types';

// Event emitter for real-time updates
class EventEmitter {
  private listeners: Record<string, Function[]> = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, data: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
}

export const eventBus = new EventEmitter();

// Mock data
const mockHospital: Hospital = {
  id: '1',
  name: 'Metropolitan General Hospital',
  address: '123 Medical Center Dr, New York, NY 10001',
  phone: '+1 (555) 123-4567',
  email: 'admin@metrogeneralhospital.com',
  services: ['ICU', 'Emergency', 'Cardiology', 'Neurology', 'Pediatrics'],
  location: { lat: 40.7589, lng: -73.9851 }
};

const mockDepartments: Department[] = [
  { id: '1', name: 'ICU', type: 'ICU', capacity: 20, available: 8 },
  { id: '2', name: 'Emergency', type: 'Emergency', capacity: 15, available: 12 },
  { id: '3', name: 'Cardiology', type: 'Cardiology', capacity: 25, available: 18 },
  { id: '4', name: 'Neurology', type: 'Neurology', capacity: 18, available: 14 }
];

const mockBeds: Bed[] = [
  { id: '1', departmentId: '1', number: 'ICU-01', status: 'Available', hasVentilator: true },
  { id: '2', departmentId: '1', number: 'ICU-02', status: 'Occupied', hasVentilator: true },
  { id: '3', departmentId: '1', number: 'ICU-03', status: 'Cleaning', hasVentilator: false },
  { id: '4', departmentId: '2', number: 'ER-01', status: 'Available', hasVentilator: false },
  { id: '5', departmentId: '2', number: 'ER-02', status: 'Available', hasVentilator: false }
];

const mockBloodUnits: BloodUnit[] = [
  { id: '1', type: 'A+', component: 'Whole Blood', quantity: 25, expiryDate: '2024-12-15', status: 'Available' },
  { id: '2', type: 'O-', component: 'RBC', quantity: 8, expiryDate: '2024-11-20', status: 'Available' },
  { id: '3', type: 'B+', component: 'Plasma', quantity: 15, expiryDate: '2024-12-01', status: 'Available' },
  { id: '4', type: 'AB-', component: 'Platelets', quantity: 3, expiryDate: '2024-11-18', status: 'Available' }
];

const mockOxygenStock: OxygenStock[] = [
  { id: '1', type: 'Cylinder', size: 'Large', quantity: 45, status: 'Available', location: 'Storage A' },
  { id: '2', type: 'Tank', size: 'Medium', quantity: 12, status: 'In Use', location: 'ICU Floor' },
  { id: '3', type: 'Concentrator', size: 'Portable', quantity: 8, status: 'Available', location: 'ER' }
];

const mockAmbulances: Ambulance[] = [
  {
    id: '1',
    vehicleNumber: 'AMB-001',
    driver: { name: 'John Martinez', phone: '+1 (555) 987-6543' },
    status: 'Available',
    location: { lat: 40.7614, lng: -73.9776 },
    lastPing: new Date().toISOString()
  },
  {
    id: '2',
    vehicleNumber: 'AMB-002',
    driver: { name: 'Sarah Johnson', phone: '+1 (555) 876-5432' },
    status: 'Dispatched',
    location: { lat: 40.7505, lng: -73.9934 },
    lastPing: new Date(Date.now() - 2 * 60 * 1000).toISOString()
  }
];

let mockLiveRequests: LiveRequest[] = [
  {
    id: '1',
    priority: 'High',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    patient: {
      name: 'Anonymous Patient',
      age: 45,
      bloodType: 'A+',
      allergies: ['Penicillin']
    },
    location: {
      lat: 40.7580,
      lng: -73.9855,
      address: '456 Park Ave, New York, NY'
    },
    requestedResources: ['ICU Bed', 'Oxygen Support'],
    status: 'Pending',
    eta: 8
  },
  {
    id: '2',
    priority: 'Critical',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    patient: {
      name: 'Emergency Patient',
      age: 32,
      bloodType: 'O-'
    },
    location: {
      lat: 40.7505,
      lng: -73.9934,
      address: '789 Broadway, New York, NY'
    },
    requestedResources: ['Blood Transfusion', 'Emergency Surgery'],
    status: 'Accepted',
    assignedAmbulance: '2',
    eta: 12
  }
];

// API functions
export const api = {
  // Dashboard
  getDashboardStats: async (): Promise<DashboardStats> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      icuBeds: { total: 20, available: 8 },
      ventilators: { total: 15, available: 6 },
      oxygenCylinders: { total: 65, available: 45 },
      bloodUnits: {
        'A+': 25, 'A-': 12, 'B+': 15, 'B-': 8,
        'AB+': 6, 'AB-': 3, 'O+': 32, 'O-': 8
      },
      ambulances: { total: 8, onDuty: 6 },
      averageResponseTime: 7.5
    };
  },

  // Live Requests
  getLiveRequests: async (): Promise<LiveRequest[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockLiveRequests;
  },

  acceptRequest: async (requestId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const request = mockLiveRequests.find(r => r.id === requestId);
    if (request) {
      request.status = 'Accepted';
      eventBus.emit('requestUpdated', request);
    }
  },

  // Beds
  getBeds: async (): Promise<Bed[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockBeds;
  },

  updateBedStatus: async (bedId: string, status: Bed['status']): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const bed = mockBeds.find(b => b.id === bedId);
    if (bed) {
      bed.status = status;
      eventBus.emit('bedUpdated', bed);
    }
  },

  // Blood Bank
  getBloodUnits: async (): Promise<BloodUnit[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockBloodUnits;
  },

  // Oxygen
  getOxygenStock: async (): Promise<OxygenStock[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockOxygenStock;
  },

  // Ambulances
  getAmbulances: async (): Promise<Ambulance[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockAmbulances;
  },

  // Hospital info
  getHospital: async (): Promise<Hospital> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockHospital;
  }
};

// Simulate real-time updates
setInterval(() => {
  // Randomly update ambulance locations
  mockAmbulances.forEach(ambulance => {
    if (ambulance.status === 'Dispatched' || ambulance.status === 'En Route') {
      ambulance.location.lat += (Math.random() - 0.5) * 0.001;
      ambulance.location.lng += (Math.random() - 0.5) * 0.001;
      ambulance.lastPing = new Date().toISOString();
      eventBus.emit('ambulanceLocationUpdated', ambulance);
    }
  });
}, 10000);

// Simulate new emergency requests
setInterval(() => {
  if (Math.random() < 0.3) { // 30% chance every 30 seconds
    const newRequest: LiveRequest = {
      id: Date.now().toString(),
      priority: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)] as any,
      timestamp: new Date().toISOString(),
      patient: {
        name: 'New Emergency Patient',
        age: Math.floor(Math.random() * 80) + 20,
        bloodType: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'][Math.floor(Math.random() * 8)]
      },
      location: {
        lat: 40.7589 + (Math.random() - 0.5) * 0.02,
        lng: -73.9851 + (Math.random() - 0.5) * 0.02,
        address: `${Math.floor(Math.random() * 999) + 1} Emergency St, New York, NY`
      },
      requestedResources: ['Emergency Care'],
      status: 'Pending'
    };
    mockLiveRequests.unshift(newRequest);
    eventBus.emit('newRequest', newRequest);
  }
}, 30000);