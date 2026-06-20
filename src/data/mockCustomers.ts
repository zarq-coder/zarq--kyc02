/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CustomerKYC } from '../types';

export const INITIAL_MOCK_CUSTOMERS: CustomerKYC[] = [
  {
    id: 'ZARQ-2026-0001',
    fullName: 'Dennis Mwangi',
    phoneNumber: '+254 712 345 678',
    nationalId: '33445566',
    nationality: 'Kenyan',
    estateArea: 'Kilimani, Nairobi',
    subscriptionPlan: 'weekly-desk',
    natureOfWork: 'Startup',
    companyName: 'BazaTech Solutions',
    descriptionOfActivities: 'Building an online marketplace platform and hosting standard team standups, code collaboration, and product demos.',
    emergencyContact: {
      fullName: 'Mercy Mwangi',
      relationship: 'Spouse',
      phoneNumber: '+254 722 999 888'
    },
    termsAccepted: true,
    status: 'pending',
    registrationDate: '2026-06-08T09:15:30.000Z',
    documentName: 'national_id_front.jpg'
  },
  {
    id: 'ZARQ-2026-0002',
    fullName: 'Sarah Jenkins',
    phoneNumber: '+1 (555) 019-2834',
    nationalId: 'US-9912830-ID',
    nationality: 'American',
    estateArea: 'Westlands, Brookside',
    subscriptionPlan: 'monthly-desk',
    natureOfWork: 'Software Developer',
    companyName: 'PixelCraft Labs',
    descriptionOfActivities: 'Full-stack development, remote client daily meetings via videoconference, coding high-fidelity react interfaces.',
    emergencyContact: {
      fullName: 'Robert Jenkins',
      relationship: 'Father',
      phoneNumber: '+1 (555) 019-2800'
    },
    termsAccepted: true,
    status: 'approved',
    registrationDate: '2026-06-01T14:22:15.000Z',
    documentName: 'us_passport_main.pdf'
  },
  {
    id: 'ZARQ-2026-0003',
    fullName: 'Amara Okafor',
    phoneNumber: '+234 803 111 2222',
    nationalId: 'NG-8899221',
    nationality: 'Nigerian',
    estateArea: 'Kileleshwa, Nairobi',
    subscriptionPlan: 'weekly-pc',
    natureOfWork: 'Freelancer',
    companyName: 'Okafor Media Group',
    descriptionOfActivities: 'Providing content localization, copyediting, research publications, and general advisory services for global pan-African brands.',
    emergencyContact: {
      fullName: 'Chidi Okafor',
      relationship: 'Brother',
      phoneNumber: '+234 805 777 8888'
    },
    termsAccepted: true,
    status: 'approved',
    registrationDate: '2026-06-03T11:05:00.000Z',
    documentName: 'nigerian_passport.jpg'
  },
  {
    id: 'ZARQ-2026-0004',
    fullName: 'Liam Fischer',
    phoneNumber: '+49 172 888999',
    nationalId: 'DE-AB771299',
    nationality: 'German',
    estateArea: 'Karen, Nairobi Range',
    subscriptionPlan: 'monthly-pc',
    natureOfWork: 'Other',
    natureOfWorkOther: 'Environmental Consultant',
    companyName: 'EcoSphere Advisory',
    descriptionOfActivities: 'Drafting reports on sustainability compliance for local agriculture projects, field trip documentation, and remote consultations with Munich board.',
    emergencyContact: {
      fullName: 'Emma Fischer',
      relationship: 'Sister',
      phoneNumber: '+49 173 111222'
    },
    termsAccepted: true,
    status: 'rejected',
    registrationDate: '2026-05-28T08:44:11.000Z',
    documentName: 'id_card_german_back.png'
  },
  {
    id: 'ZARQ-2026-0005',
    fullName: 'Yuki Tanaka',
    phoneNumber: '+81 90 1234 5678',
    nationalId: 'JP-7766554',
    nationality: 'Chinese', // common list or represented
    estateArea: 'Lavington Crescent',
    subscriptionPlan: 'monthly-desk',
    natureOfWork: 'Content Creator',
    companyName: 'Yuki Vlogs',
    descriptionOfActivities: 'Video editing, scripting, research on East African tourism, and uploading ultra high definition podcasts from high-speed workspace fiber.',
    emergencyContact: {
      fullName: 'Hiroshi Tanaka',
      relationship: 'Partner',
      phoneNumber: '+81 90 9876 5432'
    },
    termsAccepted: true,
    status: 'pending',
    registrationDate: '2026-06-09T12:30:00.000Z',
    documentName: 'jp_passport_copy.pdf'
  }
];
