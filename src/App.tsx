/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, ShieldAlert, Users, ClipboardCheck, 
  MapPin, HelpCircle, HardDrive, DollarSign, Lock, 
  Sparkles, CheckCircle2, Landmark, Compass, Key,
  Settings
} from 'lucide-react';
import { CustomerKYC } from './types';
import { INITIAL_MOCK_CUSTOMERS } from './data/mockCustomers';
import KycForm from './components/KycForm';
import AdminDashboard from './components/AdminDashboard';
import SuccessPage from './components/SuccessPage';
import PrivacyModal from './components/PrivacyModal';
import TermsModal from './components/TermsModal';
import SupportModal from './components/SupportModal';
import { 
  isSupabaseConfigured, 
  supabaseConfigStatus,
  insertCustomerToSupabase, 
  updateCustomerStatusInSupabase, 
  fetchCustomersFromSupabase,
  deleteCustomerFromSupabase
} from './lib/supabase';

export default function App() {
  const [customers, setCustomers] = useState<CustomerKYC[]>([]);
  const [activeRole, setActiveRole] = useState<'customer' | 'admin'>('customer');
  const [submittedCustomer, setSubmittedCustomer] = useState<CustomerKYC | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [supabaseOnline, setSupabaseOnline] = useState<boolean | null>(null);
  const [supabaseError, setSupabaseError] = useState('');
  
  // Security log pin code check for Admin Portal
  const [adminPin, setAdminPin] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [pinError, setPinError] = useState('');

  // Hydrate customers from Supabase or localStorage
  useEffect(() => {
    async function loadData() {
      if (isSupabaseConfigured) {
        const remoteData = await fetchCustomersFromSupabase();
        if (remoteData !== null) {
          setSupabaseOnline(true);
          setCustomers(remoteData);
          localStorage.setItem('zarq_customers_db', JSON.stringify(remoteData));
          return;
        }
        setSupabaseOnline(false);
        setSupabaseError('Unable to fetch Supabase customer records. Showing cached data instead.');
      }
      
      const cached = localStorage.getItem('zarq_customers_db');
      if (cached) {
        try {
          setCustomers(JSON.parse(cached));
          return;
        } catch (e) {
          console.warn('Failed to parse cached customer data, loading fallback behavior.', e);
        }
      }

      if (!isSupabaseConfigured) {
        setCustomers(INITIAL_MOCK_CUSTOMERS);
        localStorage.setItem('zarq_customers_db', JSON.stringify(INITIAL_MOCK_CUSTOMERS));
      } else {
        setCustomers([]);
      }
    }
    loadData();
  }, []);

  const saveCustomersToDb = (newCustomersList: CustomerKYC[]) => {
    setCustomers(newCustomersList);
    localStorage.setItem('zarq_customers_db', JSON.stringify(newCustomersList));
  };

  // Form submission handler
  const handleKycSubmit = async (formData: Omit<CustomerKYC, 'id' | 'status' | 'registrationDate'>) => {
    const yearSub = new Date().getFullYear();
    const uuidSegment = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().split('-')[0].toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase();
    const newId = `ZARQ-${yearSub}-${uuidSegment}`;

    const newCustomer: CustomerKYC = {
      ...formData,
      id: newId,
      status: 'pending',
      registrationDate: new Date().toISOString()
    };

    let remoteSuccess = true;
    if (isSupabaseConfigured) {
      remoteSuccess = await insertCustomerToSupabase(newCustomer);
      if (!remoteSuccess) {
        setSupabaseOnline(false);
        setSupabaseError('Failed to save new registration to Supabase. Data is cached locally until connection is restored.');
      }
    }

    const updatedList = [newCustomer, ...customers];
    saveCustomersToDb(updatedList);
    setSubmittedCustomer(newCustomer);

    if (isSupabaseConfigured && !remoteSuccess) {
      console.warn('Supabase insert failed; record stored only locally until connection is restored.');
    }
  };

  // Admin approval operations
  const handleApproveCustomer = async (id: string) => {
    const updated = customers.map(c => {
      if (c.id === id) {
        return { ...c, status: 'approved' as const };
      }
      return c;
    });
    saveCustomersToDb(updated);
    if (isSupabaseConfigured) {
      const success = await updateCustomerStatusInSupabase(id, 'approved');
      if (!success) {
        setSupabaseOnline(false);
        setSupabaseError('Failed to update customer status in Supabase. Local cache will be used until the connection is restored.');
      }
    }
  };

  const handleRejectCustomer = async (id: string) => {
    const updated = customers.map(c => {
      if (c.id === id) {
        return { ...c, status: 'rejected' as const };
      }
      return c;
    });
    saveCustomersToDb(updated);
    if (isSupabaseConfigured) {
      const success = await updateCustomerStatusInSupabase(id, 'rejected');
      if (!success) {
        setSupabaseOnline(false);
        setSupabaseError('Failed to update customer status in Supabase. Local cache will be used until the connection is restored.');
      }
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    const updated = customers.filter(c => c.id !== id);
    saveCustomersToDb(updated);
    if (isSupabaseConfigured) {
      const success = await deleteCustomerFromSupabase(id);
      if (!success) {
        setSupabaseOnline(false);
        setSupabaseError('Failed to delete customer from Supabase. Local cache will be used until the connection is restored.');
      }
    }
  };

  // Admin authorization PIN helper (secure custom check: 'zarq@001' for access)
  const handleAdminVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === 'zarq@001') {
      setIsAdminAuthenticated(true);
      setPinError('');
    } else {
      setPinError('Invalid Staff Security Key. Please verify and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col justify-between">
      
      {/* GLOBAL TOP NAVIGATION RAIL (no-print) */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          
          {/* Logo / Brand identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-zarq-primary flex items-center justify-center text-white font-extrabold shadow-sm shadow-emerald-700/20">
              <Building2 className="w-4 h-4 sm:w-5 sm:h-5 w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-extrabold text-base sm:text-lg text-slate-800 tracking-tight leading-none block">
                Zarq <span className="text-zarq-primary">Workspace</span>
              </span>
              <span className="text-slate-400 text-[10px] sm:text-[10px] block leading-none mt-0.5 tracking-wider font-semibold uppercase">Premium Coworking Hub</span>
            </div>
          </div>

          {/* Connection status badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 text-[10px] font-medium text-slate-500">
            {supabaseConfigStatus.configured ? (
              supabaseOnline === null ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                  <span className="text-slate-600">Checking Supabase connection...</span>
                </>
              ) : supabaseOnline === false ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-slate-600">Supabase connection issue</span>
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-slate-600">Database Connected</span>
                </>
              )
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>{supabaseConfigStatus.message}</span>
              </>
            )}
          </div>


        </div>
      </header>

      {/* CORE FRAMEWORK WORKSPACE CONTAINER */}
      <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 flex-grow">
        
        {/* CUSTOMER GUEST WORKSPACE VIEW */}
        {activeRole === 'customer' && (
          <div className="space-y-6">
            
            {/* SUCCESS VIEW EXCLUSION */}
            {!submittedCustomer ? (
              <div className="space-y-6">
                                {/* PAGE HEADER */}
                <div className="max-w-2xl mx-auto text-center space-y-2.5 no-print mb-6 sm:mb-8">
                  <h1 className="text-2xl sm:text-3.5xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight leading-tight px-1">
                    Zarq Workspace KYC Registration
                  </h1>
                  <p className="text-slate-500 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed px-2">
                    Complete your fast security profile to register lock-in subscription coworking services.
                  </p>
                  
                  {/* Small notice banner */}
                  <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl sm:rounded-full bg-slate-100 text-[10px] sm:text-[11px] text-slate-500 max-w-lg border border-slate-200 mx-2 text-left sm:text-center">
                    <ShieldAlert className="w-3.5 h-3.5 text-zarq-primary shrink-0" />
                    <span>Confidential identity verification records remain strictly encrypted & secure.</span>
                  </div>
                </div>

                {/* FORM WORK INTERFACE */}
                <KycForm 
                  onSubmit={handleKycSubmit} 
                  onViewPrivacy={() => setIsPrivacyOpen(true)} 
                  onViewTerms={() => setIsTermsOpen(true)} 
                />
              </div>
            ) : (
              /* SUCCESS SCREEN REGISTRY VIEW */
              <SuccessPage 
                customer={submittedCustomer} 
                onReturnHome={() => setSubmittedCustomer(null)} 
              />
            )}
            
          </div>
        )}

        {/* STAFF ADMINISTRATION PANEL VIEW */}
        {activeRole === 'admin' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-250 pb-5 mb-2 no-print">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <ClipboardCheck className="w-7 h-7 text-zarq-primary" />
                  Staff Administration Portal
                </h1>
                <p className="text-slate-500 text-xs mt-1">
                  Manage workspace registration databases, review security files, export profiles, and coordinate subscriber verifications.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {isAdminAuthenticated && (
                  <button
                    onClick={() => {
                      setIsAdminAuthenticated(false);
                      setAdminPin('');
                    }}
                    className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold rounded-lg transition"
                  >
                    Lock Portal Session
                  </button>
                )}
                <button
                  onClick={() => {
                    setActiveRole('customer');
                    setSubmittedCustomer(null);
                  }}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-zarq-primary text-[10px] font-bold rounded-lg transition border border-emerald-200"
                >
                  Return to Customer Portal
                </button>
              </div>
            </div>

            {/* AUTHORIZATION PIN PROMPT SCREEN */}
            {!isAdminAuthenticated ? (
              <div className="max-w-md mx-auto my-12 bg-white rounded-2xl border border-slate-100 p-8 shadow-xl text-center space-y-6">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-zarq-primary mx-auto border border-emerald-100">
                  <Lock className="w-6 h-6" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-lg font-display font-semibold text-slate-800">Secure Staff Area</h3>
                  <p className="text-slate-400 text-xs leading-normal">
                    This section contains private customer verification dossiers and files. Enter staff password to proceed.
                  </p>
                </div>

                <form onSubmit={handleAdminVerify} className="space-y-4 text-left">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Access Passkey
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-zarq-primary"
                      placeholder="Enter staff security passkey..."
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                    />
                    {pinError && (
                      <p className="text-red-500 text-[10px] font-semibold mt-2">{pinError}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition duration-150"
                  >
                    Unlock Portal
                  </button>
                </form>

                <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <span>Authorized Personnel Only</span>
                </div>
              </div>
            ) : (
              /* SECURE VERIFIED CRM MONITOR */
              <AdminDashboard 
                customers={customers} 
                onApprove={handleApproveCustomer} 
                onReject={handleRejectCustomer} 
                onDelete={handleDeleteCustomer}
              />
            )}

          </div>
        )}

      </main>

      {/* COMPLIANCE / PARTNERSHIP FOOTER (no-print) */}
      <footer className="bg-white border-t border-slate-100 py-5 text-center text-[10px] sm:text-[11px] text-slate-400 font-medium no-print mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-1.5 justify-center sm:justify-start">
            <p className="tracking-wide text-slate-400">© 2026 Zarq Workspace. All rights reserved.</p>
            <button
              onClick={() => {
                setActiveRole(activeRole === 'admin' ? 'customer' : 'admin');
                setSubmittedCustomer(null);
                setAdminPin('');
              }}
              className="text-slate-200 hover:text-slate-400 hover:scale-105 active:scale-95 transition-all p-0.5 rounded-md focus:outline-none cursor-pointer"
              title="Staff Portal Setup"
              aria-label="Staff Portal Setup"
              id="footer-staff-portal-btn"
            >
              <Settings className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-3 sm:gap-3.5 text-slate-400">
            <button 
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-slate-600 cursor-pointer focus:outline-none transition-colors duration-150"
              id="footer-privacy-policy-btn"
            >
              Privacy Policy
            </button>
            <span className="text-slate-200">•</span>
            <button 
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-slate-600 cursor-pointer focus:outline-none transition-colors duration-150"
              id="footer-workspace-terms-btn"
            >
              Workspace Terms
            </button>
            <span className="text-slate-200">•</span>
            <button 
              onClick={() => setIsSupportOpen(true)}
              className="hover:text-slate-600 cursor-pointer focus:outline-none transition-colors duration-150"
              id="footer-support-services-btn"
            >
              Support Service
            </button>
          </div>
        </div>
      </footer>

      {/* PRIVACY POLICY, TERMS & SUPPORT MODALS */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </div>
  );
}
