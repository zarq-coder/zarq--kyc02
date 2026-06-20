/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SubscriptionPlan = 'weekly-desk' | 'weekly-pc' | 'monthly-desk' | 'monthly-pc';

export interface EmergencyContact {
  fullName?: string;
  relationship?: string;
  phoneNumber?: string;
}

export interface CustomerKYC {
  id: string;
  fullName: string;
  phoneNumber: string;
  nationalId: string;
  nationality: string;
  estateArea: string;
  subscriptionPlan: SubscriptionPlan;
  natureOfWork: string;
  natureOfWorkOther?: string;
  companyName?: string;
  descriptionOfActivities: string;
  emergencyContact?: EmergencyContact;
  termsAccepted: boolean;
  status: 'pending' | 'approved' | 'rejected';
  registrationDate: string; // ISO string
  documentUrl?: string; // Data URL or placeholder
  documentName?: string; // Uploaded file name
}

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlan, { title: string; price: string; description: string; duration: string }> = {
  'weekly-desk': {
    title: 'Weekly Dedicated Desk',
    price: '$45',
    description: 'A personal designated desk in our open plan area with 24/7 access.',
    duration: 'per week'
  },
  'weekly-pc': {
    title: 'Weekly Own Computer',
    price: '$30',
    description: 'Hot desking solution. Bring your own laptop/computer and sit anywhere.',
    duration: 'per week'
  },
  'monthly-desk': {
    title: 'Monthly Dedicated Desk',
    price: '$150',
    description: 'Premium dedicated workstation with physical locker and business address.',
    duration: 'per month'
  },
  'monthly-pc': {
    title: 'Monthly Own Computer',
    price: '$99',
    description: 'Unlimited hot desking access. Perfect for digital nomads and freelancers.',
    duration: 'per month'
  }
};

export const COMMON_NATIONALITIES = [
  'Kenyan',
  'Ugandan',
  'Tanzanian',
  'Rwandan',
  'Burundian',
  'South Sudanese',
  'Ethiopian',
  'British',
  'American',
  'Canadian',
  'German',
  'French',
  'Indian',
  'Chinese',
  'Nigerian',
  'Ghanaian',
  'South African',
  'Other'
];

export const NATURES_OF_WORK = [
  'Service Business',
  'Retail Shop',
  'Freelancer',
  'Software Developer',
  'Graphic Designer',
  'Content Creator',
  'Digital Marketer',
  'Consultant',
  'Student',
  'Teacher',
  'NGO',
  'Government Employee',
  'Startup',
  'Other'
];
