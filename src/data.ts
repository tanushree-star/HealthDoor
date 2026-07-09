import { Doctor, NurseService, MedicalRecord, MedicineReminder, Appointment, VitalsLog, FamilyProfile, AppNotification } from './types';

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Sarah Jenkins",
    specialty: "Cardiologist",
    rating: 4.9,
    experience: 14,
    hospital: "Metro Cardiac Center",
    availability: "9:00 AM - 5:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
    price: 45,
    reviews: [
      { user: "Harold M. (Age 72)", rating: 5, comment: "Extremely patient and gentle with elder cardiac reviews. Explained the ECG simply.", date: "2026-06-28" },
      { user: "Linda K.", rating: 5, comment: "Very thorough. Online video consultation felt like a real clinic visit.", date: "2026-07-01" }
    ],
    consultationTypes: {
      video: true,
      voice: true,
      chat: true,
      homeVisit: true
    }
  },
  {
    id: "doc-2",
    name: "Dr. Robert Chen",
    specialty: "General Physician",
    rating: 4.8,
    experience: 11,
    hospital: "City Health General Hospital",
    availability: "8:00 AM - 8:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
    price: 30,
    reviews: [
      { user: "Arthur S. (Age 68)", rating: 5, comment: "Did a home visit for my grandmother. Reassuring and checked all her vitals.", date: "2026-07-02" }
    ],
    consultationTypes: {
      video: true,
      voice: true,
      chat: true,
      homeVisit: true
    }
  },
  {
    id: "doc-3",
    name: "Dr. Aisha Patel",
    specialty: "Endocrinologist (Diabetes)",
    rating: 4.95,
    experience: 16,
    hospital: "St. Jude Diabetes Care Clinic",
    availability: "10:00 AM - 6:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300",
    price: 50,
    reviews: [
      { user: "Marilyn G.", rating: 5, comment: "Helped adjust my father's insulin routine perfectly. Patient-centered care.", date: "2026-07-05" }
    ],
    consultationTypes: {
      video: true,
      voice: false,
      chat: true,
      homeVisit: false
    }
  },
  {
    id: "doc-4",
    name: "Dr. Marcus Vance",
    specialty: "Pulmonologist",
    rating: 4.7,
    experience: 9,
    hospital: "Chest & Respiratory Specialty Center",
    availability: "9:00 AM - 4:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300",
    price: 40,
    reviews: [
      { user: "George T. (Age 80)", rating: 4, comment: "Helped manage my chronic COPD symptoms. Highly analytical.", date: "2026-06-15" }
    ],
    consultationTypes: {
      video: true,
      voice: true,
      chat: false,
      homeVisit: true
    }
  }
];

export const NURSE_SERVICES: NurseService[] = [
  {
    id: "nurse-elder",
    title: "Elderly Care",
    description: "Full checkup, medication management, mobility assistance, companionship, and dynamic health logs for seniors.",
    price: "$25/Hour",
    duration: "Flexible (Daily/Weekly)",
    icon: "Heart",
    elderFriendly: true
  },
  {
    id: "nurse-injection",
    title: "Home Injections & IV Drips",
    description: "Professional administration of doctor-prescribed injections, vaccines, or rehydrating IV drips safely at home.",
    price: "$15/Session",
    duration: "30-45 mins",
    icon: "Syringe",
    elderFriendly: true
  },
  {
    id: "nurse-wound",
    title: "Wound Dressing & Post-Surgery",
    description: "Sterile surgical dressing, suture removals, post-operation monitoring, and infection prevention guides.",
    price: "$20/Session",
    duration: "45 mins",
    icon: "Bandage",
    elderFriendly: true
  },
  {
    id: "nurse-physio",
    title: "Physiotherapy Support",
    description: "Home orthopedic, neurological, or geriatric physical therapy exercises to rebuild flexibility and core strength.",
    price: "$35/Hour",
    duration: "1 Hour",
    icon: "Activity",
    elderFriendly: true
  },
  {
    id: "nurse-monitoring",
    title: "Home Health Monitoring",
    description: "Comprehensive baseline tracking (ECG snapshot, pulse ox, BP check, blood glucose profiling, lung sound test).",
    price: "$30/Visit",
    duration: "1 Hour",
    icon: "TrendingUp",
    elderFriendly: true
  }
];

export const INITIAL_RECORDS: MedicalRecord[] = [
  {
    id: "rec-1",
    title: "Quarterly Comprehensive Blood Assay",
    type: "Blood Report",
    date: "2026-06-20",
    hospital: "City Health General Hospital",
    doctorName: "Dr. Robert Chen",
    fileSize: "2.4 MB",
    summary: "Elevated Fasting Blood Sugar (134 mg/dL) indicating borderline Type 2 Diabetes. Hemoglobin (13.8 g/dL) is optimal. Serum Creatinine (0.9 mg/dL) looks healthy. Vitamin D (22 ng/mL) is insufficient.",
    scansUrls: ["https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=600"],
    allergies: ["Penicillin", "Sulfonamides"],
    chronicDiseases: ["Type 2 Diabetes", "Mild Hypertension"],
    sharedWith: ["doc-2", "doc-3"],
    diagnosesOpinions: [
      {
        doctorName: "Dr. Robert Chen (General Physician)",
        specialty: "General Practice",
        diagnosis: "Impaired Fasting Glucose & Vitamin D3 Deficiency.",
        treatment: "1. Metformin 500mg once daily after dinner.\n2. Colecalciferol (Vitamin D3) 60,000 IU weekly for 8 weeks.\n3. Daily 30-minute aerobic walk & zero refined carbohydrates.",
        date: "2026-06-22"
      },
      {
        doctorName: "Dr. Aisha Patel (Endocrinologist)",
        specialty: "Diabetes Specialist",
        diagnosis: "Early-stage Type 2 Diabetes (HbA1c 6.8%).",
        treatment: "1. Prioritize strict low-GI dietary controls before initiating heavy Metformin dosage.\n2. Begin with mild Metformin 250mg only if morning fasting remains above 130 mg/dL after 3 weeks of strict nutrition.\n3. Re-test HbA1c in 90 days.",
        date: "2026-06-25"
      }
    ]
  },
  {
    id: "rec-2",
    title: "Baseline Electrocardiogram (ECG)",
    type: "ECG",
    date: "2026-05-14",
    hospital: "Metro Cardiac Center",
    doctorName: "Dr. Sarah Jenkins",
    fileSize: "1.8 MB",
    summary: "Normal Sinus Rhythm. Heart rate averaging 72 BPM. PR interval is 160ms. No ST-segment elevation or abnormal T-wave inversion detected. Healthy cardiac electrical axis.",
    scansUrls: ["https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=600"],
    allergies: ["Penicillin"],
    chronicDiseases: ["Mild Hypertension"],
    sharedWith: ["doc-1"],
    diagnosesOpinions: [
      {
        doctorName: "Dr. Sarah Jenkins (Cardiologist)",
        specialty: "Cardiology",
        diagnosis: "Completely healthy cardiac electrical activity. No coronary ischemia signs.",
        treatment: "Maintain low-sodium dietary habits. Continue current mild anti-hypertensive medication (Amlodipine 5mg). Retake ECG in 1 year.",
        date: "2026-05-15"
      }
    ]
  }
];

export const INITIAL_REMINDERS: MedicineReminder[] = [
  {
    id: "rem-1",
    medicineName: "Metformin 500mg",
    dosage: "1 Tablet",
    frequency: "Daily (After Dinner)",
    timeSlot: "08:30 PM",
    takenToday: "Pending",
    consecutiveMisses: 0,
    caregiverAlerted: false,
    notes: "For managing Fasting Blood Sugar. Do not take on empty stomach."
  },
  {
    id: "rem-2",
    medicineName: "Amlodipine 5mg",
    dosage: "1 Tablet",
    frequency: "Daily (Morning)",
    timeSlot: "08:00 AM",
    takenToday: "Taken",
    consecutiveMisses: 0,
    caregiverAlerted: false,
    notes: "Hypertension control. Check BP prior to taking."
  },
  {
    id: "rem-3",
    medicineName: "Vitamin D3 (Cholecalciferol)",
    dosage: "1 Capsule (60,000 IU)",
    frequency: "Weekly (Sunday morning)",
    timeSlot: "09:30 AM",
    takenToday: "Pending",
    consecutiveMisses: 0,
    caregiverAlerted: false,
    notes: "Take with milk for optimal lipid-bound absorption."
  }
];

export const UPCOMING_APPOINTMENTS: Appointment[] = [
  {
    id: "appt-1",
    doctorName: "Dr. Aisha Patel",
    specialty: "Endocrinologist (Diabetes)",
    date: "2026-07-12",
    time: "10:30 AM",
    type: "Video Consult",
    status: "Upcoming",
    hospitalName: "St. Jude Diabetes Care Clinic"
  },
  {
    id: "appt-2",
    doctorName: "Dr. Robert Chen",
    specialty: "General Physician",
    date: "2026-07-18",
    time: "02:00 PM",
    type: "Home Visit",
    status: "Upcoming",
    hospitalName: "City Health General Hospital"
  }
];

export const VITALS_HISTORY: VitalsLog[] = [
  {
    id: "vit-1",
    timestamp: "Mon, Jul 5",
    bloodPressureSystolic: 135,
    bloodPressureDiastolic: 84,
    bloodSugar: 142,
    heartRate: 74,
    oxygenSpO2: 98,
    temperature: 98.4,
    weight: 76.5
  },
  {
    id: "vit-2",
    timestamp: "Tue, Jul 6",
    bloodPressureSystolic: 128,
    bloodPressureDiastolic: 80,
    bloodSugar: 135,
    heartRate: 71,
    oxygenSpO2: 99,
    temperature: 98.2,
    weight: 76.4
  },
  {
    id: "vit-3",
    timestamp: "Wed, Jul 7",
    bloodPressureSystolic: 130,
    bloodPressureDiastolic: 82,
    bloodSugar: 128,
    heartRate: 72,
    oxygenSpO2: 97,
    temperature: 98.6,
    weight: 76.2
  },
  {
    id: "vit-4",
    timestamp: "Thu, Jul 8",
    bloodPressureSystolic: 125,
    bloodPressureDiastolic: 79,
    bloodSugar: 118,
    heartRate: 69,
    oxygenSpO2: 98,
    temperature: 98.3,
    weight: 76.1
  },
  {
    id: "vit-5",
    timestamp: "Fri, Jul 9 (Today)",
    bloodPressureSystolic: 122,
    bloodPressureDiastolic: 78,
    bloodSugar: 114,
    heartRate: 68,
    oxygenSpO2: 99,
    temperature: 98.1,
    weight: 76.0
  }
];

export const INITIAL_PROFILES: FamilyProfile[] = [
  {
    id: "prof-1",
    name: "Arthur deyt",
    relation: "Self",
    age: 42,
    bloodGroup: "O-Positive",
    allergies: ["Sulfonamides"],
    medications: ["Metformin 500mg", "Vitamin D3"],
    chronicDiseases: ["Type 2 Diabetes"],
    insuranceProvider: "Cigna Comprehensive Care",
    insuranceId: "CIG-992015-X"
  },
  {
    id: "prof-2",
    name: "Martha deyt",
    relation: "Grandmother",
    age: 82,
    bloodGroup: "O-Positive",
    allergies: ["Penicillin", "Aspirin"],
    medications: ["Amlodipine 5mg", "Atorvastatin 10mg", "JointFlex Glucosamine"],
    chronicDiseases: ["Mild Hypertension", "Severe Osteoarthritis"],
    insuranceProvider: "Medicare Premium Advantage",
    insuranceId: "MED-88122-A"
  },
  {
    id: "prof-3",
    name: "Thomas deyt",
    relation: "Father",
    age: 69,
    bloodGroup: "B-Negative",
    allergies: ["Shellfish"],
    medications: ["Metoprolol 25mg", "Insulin Glargine (Nightly)"],
    chronicDiseases: ["Coronary Artery Disease", "Advanced Diabetes"],
    insuranceProvider: "BlueCross Core Health",
    insuranceId: "BC-11928-P"
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "not-1",
    title: "Morning Medicine Due",
    description: "It's time for Amlodipine 5mg. Take 1 Tablet with a glass of water.",
    timestamp: "08:00 AM",
    type: "reminder",
    read: true
  },
  {
    id: "not-2",
    title: "Blood Assay Categorized",
    description: "Your recent Blood Assay from City Health General Hospital has been parsed and uploaded to the Medical Vault.",
    timestamp: "Yesterday",
    type: "report",
    read: false
  },
  {
    id: "not-3",
    title: "Upcoming Video Consultation",
    description: "Your consultation with Dr. Aisha Patel is scheduled in 3 days. Prepare fasting logs.",
    timestamp: "2 Days Ago",
    type: "appointment",
    read: true
  }
];
