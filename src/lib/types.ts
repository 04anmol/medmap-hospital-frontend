// Core data types for MedMap Hospital Dashboard

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  services: string[];
  location: {
    lat: number;
    lng: number;
  };
}

export interface Department {
  id: string;
  name: string;
  type: 'ICU' | 'Emergency' | 'Cardiology' | 'Neurology' | 'Pediatrics' | 'General';
  capacity: number;
  available: number;
}

export interface Bed {
  id: string;
  departmentId: string;
  number: string;
  status: 'Available' | 'Occupied' | 'Cleaning' | 'Blocked';
  hasVentilator: boolean;
  patientId?: string;
}

export interface BloodUnit {
  id: string;
  type: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  component: 'Whole Blood' | 'Plasma' | 'Platelets' | 'RBC';
  quantity: number;
  expiryDate: string;
  status: 'Available' | 'Reserved' | 'Expired';
}

export interface OxygenStock {
  id: string;
  type: 'Cylinder' | 'Tank' | 'Concentrator';
  size: string;
  quantity: number;
  status: 'Available' | 'In Use' | 'Refilling' | 'Maintenance';
  location: string;
}

export interface Ambulance {
  id: string;
  vehicleNumber: string;
  driver: {
    name: string;
    phone: string;
  };
  status: 'Available' | 'Dispatched' | 'En Route' | 'Off Duty';
  location: {
    lat: number;
    lng: number;
  };
  lastPing: string;
}

export interface LiveRequest {
  id: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  timestamp: string;
  patient: {
    name: string;
    age: number;
    bloodType: string;
    allergies?: string[];
  };
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  requestedResources: string[];
  status: 'Pending' | 'Accepted' | 'Assigned' | 'En Route' | 'Completed';
  assignedAmbulance?: string;
  assignedBed?: string;
  eta?: number;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'ER Nurse' | 'Blood Bank' | 'Oxygen Manager' | 'SuperAdmin';
  department?: string;
  phone: string;
  status: 'Active' | 'Inactive';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  resourceType: string;
  resourceId: string;
  changes: Record<string, any>;
}

export interface DashboardStats {
  icuBeds: {
    total: number;
    available: number;
  };
  ventilators: {
    total: number;
    available: number;
  };
  oxygenCylinders: {
    total: number;
    available: number;
  };
  bloodUnits: Record<string, number>;
  ambulances: {
    total: number;
    onDuty: number;
  };
  averageResponseTime: number;
}