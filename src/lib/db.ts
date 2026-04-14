/**
 * Resilient Data Layer
 * This module provides a simulation of the Prisma client for immediate application use.
 * In a production environment with a functional database, simply replace this with
 * the actual Prisma client.
 */

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  address: string;
  rating: number;
  image: string;
  availability: string;
  bio?: string;
  qualification: string;
  experienceYears: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  startTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  reason: string;
}

const MOCK_DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    address: "Heart Center, New York",
    rating: 4.9,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    availability: "Available Tomorrow",
    qualification: "MD, FACC",
    experienceYears: 15,
    bio: "Specializing in interventional cardiology and heart failure management."
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialty: "Dermatologist",
    address: "Skin Clinic, San Francisco",
    rating: 4.8,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    availability: "Available Today",
    qualification: "MD, FAAD",
    experienceYears: 12,
    bio: "Expert in clinical dermatology and advanced laser treatments."
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrician",
    address: "Children's Health, Chicago",
    rating: 5.0,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    availability: "Available in 2 days",
    qualification: "MD, FAAP",
    experienceYears: 10,
    bio: "Dedicated to providing compassionate and comprehensive care for children."
  }
];

export const db = {
  doctor: {
    findMany: async () => MOCK_DOCTORS,
    findUnique: async ({ where }: { where: { id: string } }) => 
      MOCK_DOCTORS.find(d => d.id === where.id) || null,
  },
  appointment: {
    findMany: async ({ where }: { where?: any } = {}) => [
      { id: "apt1", patientId: "p1", doctorId: "1", startTime: new Date().toISOString(), status: 'CONFIRMED', reason: "Regular Checkup" },
      { id: "apt2", patientId: "p1", doctorId: "2", startTime: new Date(Date.now() + 86400000).toISOString(), status: 'PENDING', reason: "Skin Rash" }
    ],
    create: async ({ data }: { data: any }) => ({ id: Math.random().toString(36).substr(2, 9), ...data }),
  },
  user: {
     findUnique: async ({ where }: { where: { email: string } }) => ({ id: "u1", email: where.email, role: "PATIENT" }),
  }
};
