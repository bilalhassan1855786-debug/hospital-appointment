import { Doctor } from '@/types/doctor'

export const defaultDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Ahmed Ali',
    specialization: 'Cardiologist',
    qualification: 'MBBS, FCPS (Cardiology)',
    treatments: [
      'Heart Checkup',
      'ECG',
      'Angiography',
      'Blood Pressure Management',
    ],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu'],
    timing: '5:00 PM - 9:00 PM',
    image: '/doctors/ahmed.jpg',
  },
  {
    id: '2',
    name: 'Dr. Sara Khan',
    specialization: 'Dermatologist',
    qualification: 'MBBS, DDerm',
    treatments: [
      'Skin Allergy',
      'Acne Treatment',
      'Laser Therapy',
      'Skin Infection',
    ],
    workingDays: ['Mon', 'Wed', 'Fri'],
    timing: '4:00 PM - 8:00 PM',
    image: '/doctors/sara.jpg',
  },
  {
    id: '3',
    name: 'Dr. Usman Tariq',
    specialization: 'Neurologist',
    qualification: 'MBBS, FCPS (Neurology)',
    treatments: [
      'Migraine',
      'Brain Disorders',
      'Nerve Pain',
      'Epilepsy',
    ],
    workingDays: ['Tue', 'Thu', 'Sat'],
    timing: '6:00 PM - 10:00 PM',
    image: '/doctors/usman.jpg',
  },
]