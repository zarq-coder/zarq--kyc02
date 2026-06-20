/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';
import { CustomerKYC } from '../types';

const env = (import.meta as any).env || {};
const normalizeEnv = (value: string) => value.trim().replace(/^['"]|['"]$/g, '');
const supabaseUrl = normalizeEnv(env.VITE_SUPABASE_URL || '');
const supabaseAnonKey = normalizeEnv(env.VITE_SUPABASE_ANON_KEY || '');

const isPlaceholderUrl =
  !supabaseUrl ||
  /your(?:-|_)?supabase(?:-|_)?project/i.test(supabaseUrl) ||
  (/supabase\.co/i.test(supabaseUrl) && supabaseUrl.includes('your-'));
const isPlaceholderKey =
  !supabaseAnonKey ||
  /your(?:-|_)?supabase/i.test(supabaseAnonKey) ||
  (/anon[-_ ]?key/i.test(supabaseAnonKey) && supabaseAnonKey.toLowerCase().includes('your'));

export const isSupabaseConfigured = !!(
  supabaseUrl &&
  supabaseAnonKey &&
  !isPlaceholderUrl &&
  !isPlaceholderKey
);

export const supabaseConfigStatus = isSupabaseConfigured
  ? { configured: true, message: 'Supabase configured' }
  : {
      configured: false,
      message: supabaseUrl || supabaseAnonKey
        ? 'Supabase config invalid or placeholder values detected. Replace .env values with your real Supabase project URL and anon key.'
        : 'Supabase not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.'
    };

// Lazily initialized Supabase client
export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

/**
 * Sync logic to send registration dossiers to Supabase if connected
 * Table schema should match:
 * 
 * create table customers (
 *   id text primary key,
 *   full_name text not null,
 *   phone_number text not null,
 *   national_id text not null,
 *   nationality text not null,
 *   estate_area text not null,
 *   subscription_plan text not null,
 *   nature_of_work text not null,
 *   company_name text,
 *   description_of_activities text not null,
 *   emergency_contact jsonb,
 *   terms_accepted boolean not null,
 *   status text not null,
 *   registration_date timestamp with time zone default timezone('utc'::text, now()) not null,
 *   document_name text
 * );
 */
export async function insertCustomerToSupabase(customer: CustomerKYC): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase
      .from('customers')
      .insert([
        {
          id: customer.id,
          full_name: customer.fullName,
          phone_number: customer.phoneNumber,
          national_id: customer.nationalId,
          nationality: customer.nationality,
          estate_area: customer.estateArea,
          subscription_plan: customer.subscriptionPlan,
          nature_of_work: customer.natureOfWork,
          company_name: customer.companyName,
          description_of_activities: customer.descriptionOfActivities,
          emergency_contact: customer.emergencyContact,
          terms_accepted: customer.termsAccepted,
          status: customer.status,
          registration_date: customer.registrationDate,
          document_name: customer.documentName
        }
      ]);

    if (error) {
      console.error('Error inserting to Supabase:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Supabase request failed:', err);
    return false;
  }
}

export async function updateCustomerStatusInSupabase(id: string, status: 'approved' | 'rejected'): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase
      .from('customers')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Error updating status in Supabase:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Supabase update status failed:', err);
    return false;
  }
}

export async function deleteCustomerFromSupabase(id: string): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase
      .from('customers')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting from Supabase:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Supabase delete failed:', err);
    return false;
  }
}

export async function fetchCustomersFromSupabase(): Promise<CustomerKYC[] | null> {
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('registration_date', { ascending: false });

    if (error) {
      console.warn('Error fetching from Supabase, applying local storage fallback:', error.message);
      return null;
    }

    const rows = data || [];
    return rows.map((item: any) => ({
      id: item.id,
      fullName: item.full_name,
      phoneNumber: item.phone_number,
      nationalId: item.national_id,
      nationality: item.nationality,
      estateArea: item.estate_area,
      subscriptionPlan: item.subscription_plan as any,
      natureOfWork: item.nature_of_work,
      companyName: item.company_name,
      descriptionOfActivities: item.description_of_activities,
      emergencyContact: item.emergency_contact,
      termsAccepted: item.terms_accepted,
      status: item.status,
      registrationDate: item.registration_date,
      documentName: item.document_name
    }));
  } catch (err) {
    console.error('Supabase fetch failed:', err);
    return null;
  }
}
