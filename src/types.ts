export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: number;
  hospital: string;
  availability: string;
  imageUrl: string;
  price: number;
  reviews: { user: string; rating: number; comment: string; date: string }[];
  consultationTypes: {
    video: boolean;
    voice: boolean;
    chat: boolean;
    homeVisit: boolean;
  };
}

export interface NurseService {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  icon: string;
  elderFriendly: boolean;
}

export interface MedicalRecord {
  id: string;
  title: string;
  type: 'Prescription' | 'Blood Report' | 'X-Ray' | 'ECG' | 'Vaccination' | 'Discharge Summary';
  date: string;
  hospital: string;
  doctorName: string;
  fileSize: string;
  summary: string;
  scansUrls?: string[];
  allergies?: string[];
  chronicDiseases?: string[];
  sharedWith: string[]; // doctor ids
  diagnosesOpinions?: {
    doctorName: string;
    specialty: string;
    diagnosis: string;
    treatment: string;
    date: string;
  }[];
}

export interface MedicineReminder {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  timeSlot: string; // e.g., "08:00 AM"
  takenToday: 'Taken' | 'Skipped' | 'Pending';
  consecutiveMisses: number;
  caregiverAlerted: boolean;
  notes?: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: 'Video Consult' | 'Clinic Visit' | 'Home Visit' | 'Nurse Care' | 'Lab Test';
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  hospitalName: string;
}

export interface VitalsLog {
  id: string;
  timestamp: string;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  bloodSugar: number;
  heartRate: number;
  oxygenSpO2: number;
  temperature: number;
  weight: number;
}

export interface FamilyProfile {
  id: string;
  name: string;
  relation: 'Self' | 'Father' | 'Mother' | 'Grandfather' | 'Grandmother' | 'Spouse' | 'Child';
  age: number;
  bloodGroup: string;
  allergies: string[];
  medications: string[];
  chronicDiseases: string[];
  insuranceProvider?: string;
  insuranceId?: string;
}

export interface ActiveDispatch {
  id: string;
  type: 'Ambulance' | 'Doctor Home Visit' | 'Nurse Arrival' | 'Medicine Delivery';
  status: 'Dispatching' | 'On the Way' | 'Arrived' | 'Completed';
  etaMinutes: number;
  vehicleNo?: string;
  driverName: string;
  driverPhone: string;
  originName: string;
  destinationName: string;
  progressPercent: number; // 0 to 100 for simulated map animation
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'reminder' | 'emergency' | 'report' | 'delivery' | 'appointment';
  read: boolean;
}
