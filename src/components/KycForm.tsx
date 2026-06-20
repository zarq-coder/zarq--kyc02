/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, MapPin, Briefcase, Calendar, ShieldCheck, 
  Sparkles, Check, UploadCloud, FileText, AlertCircle, 
  Send, Clock, Sparkle, HeartHandshake
} from 'lucide-react';
import { 
  CustomerKYC, 
  SubscriptionPlan, 
  SUBSCRIPTION_PLANS, 
  COMMON_NATIONALITIES, 
  NATURES_OF_WORK 
} from '../types';

interface KycFormProps {
  onSubmit: (data: Omit<CustomerKYC, 'id' | 'status' | 'registrationDate'>) => void;
  onViewPrivacy?: () => void;
  onViewTerms?: () => void;
}

export default function KycForm({ onSubmit, onViewPrivacy, onViewTerms }: KycFormProps) {
  // Form step states if desired, but a unified side-stepper delivers maximum SaaS points
  const [activeTab, setActiveTab] = useState<'personal' | 'residence' | 'work' | 'emergency'>('personal');
  
  // Field States
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [nationality, setNationality] = useState('Kenyan');
  const [estateArea, setEstateArea] = useState('');
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionPlan>('weekly-desk');
  const [natureOfWork, setNatureOfWork] = useState('Freelancer');
  const [natureOfWorkOther, setNatureOfWorkOther] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [descriptionOfActivities, setDescriptionOfActivities] = useState('');
  
  // Emergency Contact States (Optional)
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelationship, setEmergencyRelationship] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  
  const formRef = useRef<HTMLFormElement>(null);
  const isFirstMount = useRef(true);

  // Auto-scroll the form into view smoothly when activeTab changes (e.g. step transitions on mobile views)
  React.useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeTab]);

  // Terms agreement state
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  // Validation error state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Quick fill dummy details for immediate testing
  const handleQuickFill = () => {
    setFullName('Kaelen Vance');
    setPhoneNumber('+254 799 123 456');
    setNationalId('ID-445588-26');
    setNationality('Kenyan');
    setEstateArea('Lavington, Greenacres Apartment');
    setSubscriptionPlan('monthly-desk');
    setNatureOfWork('Software Developer');
    setCompanyName('Neon Nexus Ltd');
    setDescriptionOfActivities('Building scalable software architectures, integrating machine learning tools into production pipelines, and running small webinars with local creators.');
    setEmergencyName('Diana Vance');
    setEmergencyRelationship('Sister');
    setEmergencyPhone('+254 711 222 333');
    setTermsAccepted(true);
    // Clear any previous errors
    setErrors({});
    
    // Alert user gently
    setSaveToast('Draft loaded with standard registration profile.');
    setTimeout(() => setSaveToast(null), 3000);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Personal Info
    if (!fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!phoneNumber.trim()) newErrors.phoneNumber = 'Phone Number is required';
    if (!nationalId.trim()) newErrors.nationalId = 'National ID or Passport Number is required';
    if (!nationality) newErrors.nationality = 'Nationality is required';
    
    // Residence
    if (!estateArea.trim()) newErrors.estateArea = 'Estate or Area of Residence is required';
    
    // Subscription Check
    if (!subscriptionPlan) newErrors.subscriptionPlan = 'Please select a subscription plan';
    
    // Nature of work
    if (!natureOfWork) newErrors.natureOfWork = 'Nature of work is required';
    if (natureOfWork === 'Other' && !natureOfWorkOther.trim()) {
      newErrors.natureOfWorkOther = 'Please specify your nature of work';
    }
    
    // Description of Activities
    if (!descriptionOfActivities.trim()) {
      newErrors.descriptionOfActivities = 'Description of activities conducted is required';
    } else if (descriptionOfActivities.trim().length < 15) {
      newErrors.descriptionOfActivities = 'Please describe your activities in more detail (at least 15 characters)';
    }

    // Terms check
    if (!termsAccepted) {
      newErrors.termsAccepted = 'You must accept the terms and conditions to register';
    }

    setErrors(newErrors);
    
    // If we have errors, switch tab to the first error's section
    if (Object.keys(newErrors).length > 0) {
      if (newErrors.fullName || newErrors.phoneNumber || newErrors.nationalId || newErrors.nationality) {
        setActiveTab('personal');
      } else if (newErrors.estateArea) {
        setActiveTab('residence');
      } else if (newErrors.natureOfWork || newErrors.natureOfWorkOther || newErrors.descriptionOfActivities) {
        setActiveTab('work');
      } else if (newErrors.termsAccepted) {
        setActiveTab('work'); // placed near footer/tab
      }
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        fullName,
        phoneNumber,
        nationalId,
        nationality,
        estateArea,
        subscriptionPlan,
        natureOfWork: natureOfWork === 'Other' ? natureOfWorkOther : natureOfWork,
        companyName: companyName.trim() ? companyName : undefined,
        descriptionOfActivities,
        emergencyContact: emergencyName ? {
          fullName: emergencyName,
          relationship: emergencyRelationship,
          phoneNumber: emergencyPhone
        } : undefined,
        termsAccepted
      });
    }
  };

  const handleSaveDraft = () => {
    // Simulate draft saving in localState / localStorage
    const draftName = fullName || 'Anonymous Deskseeker';
    setSaveToast(`Progress saved as draft for "${draftName}"!`);
    setTimeout(() => {
      setSaveToast(null);
    }, 4000);
  };

  const selectedPlanDetails = SUBSCRIPTION_PLANS[subscriptionPlan];

  return (
    <div className="w-full">
      {/* Visual notification bar */}
      <AnimatePresence>
        {saveToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-emerald-900 border border-emerald-500 text-emerald-100 rounded-xl shadow-xl font-medium text-sm"
          >
            <Sparkle className="w-4 h-4 text-zarq-primary animate-spin" />
            <span>{saveToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start">
        {/* Left Interactive Panel: Step progress & Plan summary view */}
        <div className="w-full lg:w-1/3 space-y-4 sm:space-y-6">
          
          {/* MOBILE STEP TRACKER & PROGRESS BAR (lg:hidden) */}
          <div className="block lg:hidden bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Your Progress</span>
                <span className="text-sm font-display font-extrabold text-slate-900 leading-none">
                  {activeTab === 'personal' && '1. Personal Information'}
                  {activeTab === 'residence' && '2. Residential Details'}
                  {activeTab === 'work' && '3. Workspace & Plan'}
                  {activeTab === 'emergency' && '4. Emergency Contacts'}
                </span>
              </div>
              <span className="text-xs font-semibold bg-zarq-light border border-zarq-primary/10 text-zarq-dark px-2.5 py-1 rounded-lg">
                Step {activeTab === 'personal' ? '1' : activeTab === 'residence' ? '2' : activeTab === 'work' ? '3' : '4'} of 4
              </span>
            </div>

            {/* Micro active progress fillbar */}
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div 
                className="h-full bg-zarq-primary transition-all duration-300 rounded-full"
                style={{ 
                  width: `${
                    activeTab === 'personal' ? '25%' : 
                    activeTab === 'residence' ? '50%' : 
                    activeTab === 'work' ? '75%' : '100%'
                  }` 
                }}
              />
            </div>

            {/* Quick action touch points */}
            <div className="flex justify-between items-center px-1">
              {[
                { tab: 'personal', num: '1', name: 'Personal' },
                { tab: 'residence', num: '2', name: 'Residence' },
                { tab: 'work', num: '3', name: 'Workspace' },
                { tab: 'emergency', num: '4', name: 'Emergency' }
              ].map((step, i) => {
                const isActive = activeTab === step.tab;
                const isCompleted = 
                  (step.tab === 'personal' && fullName && phoneNumber && nationalId) ||
                  (step.tab === 'residence' && estateArea) ||
                  (step.tab === 'work' && descriptionOfActivities) ||
                  (step.tab === 'emergency' && emergencyName && emergencyPhone);
                
                return (
                  <button
                    key={step.tab}
                    type="button"
                    onClick={() => setActiveTab(step.tab as any)}
                    className="flex flex-col items-center gap-1.5 focus:outline-none"
                    style={{ minWidth: '60px' }}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all relative ${
                      isActive 
                        ? 'bg-zarq-primary text-white shadow-sm ring-4 ring-zarq-primary/15' 
                        : isCompleted
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}>
                      {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                    </div>
                    <span className={`text-[10px] font-medium transition-colors ${
                      isActive ? 'text-zarq-primary font-bold' : 'text-slate-400'
                    }`}>
                      {step.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* DESKTOP SIDE BAR STEP SELECTOR (hidden lg:block) */}
          <div className="hidden lg:block bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Registration Flow</h3>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setActiveTab('personal')}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl transition duration-150 text-left ${
                  activeTab === 'personal'
                    ? 'bg-zarq-light text-zarq-dark font-medium border border-zarq-primary/20'
                    : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    activeTab === 'personal' ? 'bg-zarq-primary text-white' : 'bg-slate-100 text-slate-500'
                  }`}>1</span>
                  <div>
                    <p className="text-sm font-semibold leading-none">Personal Info</p>
                    <span className="text-[10px] text-slate-400">Name, Phone & ID</span>
                  </div>
                </div>
                {fullName && phoneNumber && nationalId && (
                  <Check className="w-4 h-4 text-zarq-primary" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('residence')}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl transition duration-150 text-left ${
                  activeTab === 'residence'
                    ? 'bg-zarq-light text-zarq-dark font-medium border border-zarq-primary/20'
                    : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    activeTab === 'residence' ? 'bg-zarq-primary text-white' : 'bg-slate-100 text-slate-500'
                  }`}>2</span>
                  <div>
                    <p className="text-sm font-semibold leading-none">Residence Details</p>
                    <span className="text-[10px] text-slate-400">Estate or Area</span>
                  </div>
                </div>
                {estateArea && (
                  <Check className="w-4 h-4 text-zarq-primary" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('work')}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl transition duration-150 text-left ${
                  activeTab === 'work'
                    ? 'bg-zarq-light text-zarq-dark font-medium border border-zarq-primary/20'
                    : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    activeTab === 'work' ? 'bg-zarq-primary text-white' : 'bg-slate-100 text-slate-500'
                  }`}>3</span>
                  <div>
                    <p className="text-sm font-semibold leading-none">Work & Subscription</p>
                    <span className="text-[10px] text-slate-400">Activities, Plan & Files</span>
                  </div>
                </div>
                {descriptionOfActivities && (
                  <Check className="w-4 h-4 text-zarq-primary" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('emergency')}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl transition duration-150 text-left ${
                  activeTab === 'emergency'
                    ? 'bg-zarq-light text-zarq-dark font-medium border border-zarq-primary/20'
                    : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    activeTab === 'emergency' ? 'bg-zarq-primary text-white' : 'bg-slate-100 text-slate-500'
                  }`}>4</span>
                  <div>
                    <p className="text-sm font-semibold leading-none">Emergency Contact</p>
                    <span className="text-[10px] text-slate-400">Optional Backup Person</span>
                  </div>
                </div>
                {emergencyName && emergencyPhone && (
                  <Check className="w-4 h-4 text-zarq-primary animate-pulse" />
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Right Active Registration Form Form */}
        <form ref={formRef} onSubmit={handleSubmit} id="kyc-form" className="w-full lg:w-2/3 bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden">
          <div className="h-1.5 bg-zarq-primary" />
          
          <div className="p-4 sm:p-6 md:p-8">
            <h2 className="text-base sm:text-lg md:text-xl font-display font-black text-slate-800 flex items-center gap-2 pb-4 mb-6 border-b border-slate-100">
              {activeTab === 'personal' && (
                <>
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-zarq-primary shrink-0" />
                  <span>Step 1: Personal Details</span>
                </>
              )}
              {activeTab === 'residence' && (
                <>
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-zarq-primary shrink-0" />
                  <span>Step 2: Residential Background</span>
                </>
              )}
              {activeTab === 'work' && (
                <>
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-zarq-primary shrink-0" />
                  <span>Step 3: Business & Workspace</span>
                </>
              )}
              {activeTab === 'emergency' && (
                <>
                  <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-zarq-primary shrink-0" />
                  <span>Step 4: Emergency Contacts</span>
                </>
              )}
            </h2>

            {/* ERROR SUMMARY */}
            {Object.keys(errors).length > 0 && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-red-800">Please review validation errors below:</h4>
                  <ul className="text-xs text-red-700 list-disc pl-4 mt-1 space-y-0.5">
                    {Object.values(errors).map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB INTERACTIVE WORK AREA */}
            <div className="min-h-[340px]">
              {/* TAB 1: PERSONAL INFORMATION */}
              {activeTab === 'personal' && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent transition-all`}
                      placeholder="e.g. Abdi Ibrahim, Wanjiku Kamau"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) {
                          setErrors(prev => {
                            const { fullName, ...rest } = prev;
                            return rest;
                          });
                        }
                      }}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.phoneNumber ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                        } text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent transition-all`}
                        placeholder="e.g. +254 712 345 678"
                        value={phoneNumber}
                        onChange={(e) => {
                          setPhoneNumber(e.target.value);
                          if (errors.phoneNumber) {
                            setErrors(prev => {
                              const { phoneNumber, ...rest } = prev;
                              return rest;
                            });
                          }
                        }}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        National ID / Passport Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.nationalId ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                        } text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent transition-all`}
                        placeholder="e.g. Passport, National ID, alien card"
                        value={nationalId}
                        onChange={(e) => {
                          setNationalId(e.target.value);
                          if (errors.nationalId) {
                            setErrors(prev => {
                              const { nationalId, ...rest } = prev;
                              return rest;
                            });
                          }
                        }}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Nationality <span className="text-red-500">*</span>
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent"
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                    >
                      {COMMON_NATIONALITIES.map((nat) => (
                        <option key={nat} value={nat}>
                          {nat}
                        </option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: RESIDENTIAL BACKGROUND */}
              {activeTab === 'residence' && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex gap-3 text-slate-500 text-xs mb-4">
                    <MapPin className="w-5 h-5 text-zarq-primary shrink-0" />
                    <span>Provide your current area of residency for workspace compliance and emergency management coordinates.</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Estate / Area of Residence <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.estateArea ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent transition-all`}
                      placeholder="e.g. Kilimani, Nairobi / Westlands, Brookside Drive"
                      value={estateArea}
                      onChange={(e) => {
                        setEstateArea(e.target.value);
                        if (errors.estateArea) {
                          setErrors(prev => {
                            const { estateArea, ...rest } = prev;
                            return rest;
                          });
                        }
                      }}
                      required
                    />
                  </div>
                </motion.div>
              )}

              {/* TAB 3: WORK & SUBSCRIPTION SPECIFICS */}
              {activeTab === 'work' && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-5"
                >
                  {/* Subscription Plan Selection Area */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Select Subscription Plan <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {Object.entries(SUBSCRIPTION_PLANS).map(([key, plan]) => (
                        <label
                          key={key}
                          className={`relative p-3.5 rounded-xl border cursor-pointer hover:bg-slate-50 transition-all flex items-start gap-3 text-left ${
                            subscriptionPlan === key
                              ? 'border-zarq-primary bg-zarq-light/30 ring-1 ring-zarq-primary'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <input
                            type="radio"
                            name="subscriptionPlanRadio"
                            value={key}
                            checked={subscriptionPlan === key}
                            onChange={() => setSubscriptionPlan(key as SubscriptionPlan)}
                            className="text-zarq-primary focus:ring-zarq-primary mt-1"
                          />
                          <div>
                            <span className="font-semibold block text-sm text-slate-800 leading-tight">
                              {plan.title}
                            </span>
                            <span className="text-xs text-slate-400 block mt-1">
                              {plan.description}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Business & Pro dropdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Nature of Work <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent"
                        value={natureOfWork}
                        onChange={(e) => {
                          setNatureOfWork(e.target.value);
                          if (errors.natureOfWork) {
                            setErrors(prev => {
                              const { natureOfWork, ...rest } = prev;
                              return rest;
                            });
                          }
                        }}
                      >
                        {NATURES_OF_WORK.map((work) => (
                          <option key={work} value={work}>
                            {work}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Company / Business Name <span className="text-xs text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent"
                        placeholder="e.g. PixelCraft Labs, Freelance Freelance Ltd"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Nature of work: OTHER */}
                  {natureOfWork === 'Other' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pt-1"
                    >
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Please Specify Nature of Work <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.natureOfWorkOther ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                        } text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent`}
                        placeholder="Please specify..."
                        value={natureOfWorkOther}
                        onChange={(e) => {
                          setNatureOfWorkOther(e.target.value);
                          if (errors.natureOfWorkOther) {
                            setErrors(prev => {
                              const { natureOfWorkOther, ...rest } = prev;
                              return rest;
                            });
                          }
                        }}
                      />
                    </motion.div>
                  )}

                  {/* Description of Activities */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Description of Activities Conducted in Space <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.descriptionOfActivities ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent transition-all`}
                      placeholder="Briefly describe your business, work, or activities conducted within the workspace."
                      value={descriptionOfActivities}
                      onChange={(e) => {
                        setDescriptionOfActivities(e.target.value);
                        if (errors.descriptionOfActivities) {
                           setErrors(prev => {
                             const { descriptionOfActivities, ...rest } = prev;
                             return rest;
                           });
                        }
                      }}
                      required
                    />
                  </div>
                </motion.div>
              )}

              {/* TAB 4: EMERGENCY BACKUP CONTACT */}
              {activeTab === 'emergency' && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="bg-amber-50/70 border border-amber-200/50 rounded-xl p-4 flex gap-3 text-slate-600 text-xs mb-2">
                    <HeartHandshake className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-slate-800">Why emergency contacts?</span>
                      <span>Providing emergency contact details is entirely optional but highly recommended to secure lightning-fast resolution should any medical incident occur on-premise.</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Emergency Contact Person Name <span className="text-xs text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent"
                      placeholder="e.g. Amina Kiprop"
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Relationship <span className="text-xs text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent"
                        placeholder="e.g. Spouse, Brother, Partner"
                        value={emergencyRelationship}
                        onChange={(e) => setEmergencyRelationship(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Phone Number <span className="text-xs text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-zarq-primary focus:border-transparent"
                        placeholder="e.g. +254 755 111 222"
                        value={emergencyPhone}
                        onChange={(e) => setEmergencyPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* LOWER TERMS REGION & ACTIONS FOOTER */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <label className="flex items-start gap-3 cursor-pointer p-1">
                <input
                  type="checkbox"
                  id="agree-checkbox"
                  checked={termsAccepted}
                  onChange={(e) => {
                    setTermsAccepted(e.target.checked);
                    if (errors.termsAccepted) {
                      setErrors(prev => {
                        const { termsAccepted, ...rest } = prev;
                        return rest;
                      });
                    }
                  }}
                  className="rounded text-zarq-primary focus:ring-zarq-primary mt-1"
                />
                <span className="text-xs text-slate-500 leading-normal">
                  I confirm that all information provided is accurate and I agree to Zarq Workspace's{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onViewPrivacy) onViewPrivacy();
                    }}
                    className="text-zarq-primary font-bold hover:underline inline-block focus:outline-none cursor-pointer"
                  >
                    Privacy Policy
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onViewTerms) onViewTerms();
                    }}
                    className="text-zarq-primary font-bold hover:underline inline-block focus:outline-none cursor-pointer"
                  >
                    Workspace Terms
                  </button>{' '}
                  governing membership.<span className="text-red-500 font-bold ml-0.5">*</span>
                </span>
              </label>
              {errors.termsAccepted && (
                <p className="text-[10px] font-medium text-red-500 mt-1 flex items-center gap-1">
                  <span className="inline-block w-1 h-1 bg-red-500 rounded-full animate-ping" />
                  {errors.termsAccepted}
                </p>
              )}

              {/* ACTION FOOTER BUTTONS */}
              <div className="mt-8 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  id="save-draft-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-3.5 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 transition-all focus:ring-2 focus:ring-slate-350"
                >
                  <Clock className="w-4 h-4 text-slate-400" />
                  Save and Continue Later
                </button>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                  {activeTab !== 'emergency' ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (activeTab === 'personal') setActiveTab('residence');
                        else if (activeTab === 'residence') setActiveTab('work');
                        else if (activeTab === 'work') setActiveTab('emergency');
                      }}
                      className="w-full sm:w-auto px-5 py-3 sm:py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition duration-150 text-center border border-slate-200"
                    >
                      Next Section
                    </button>
                  ) : null}

                  <button
                    type="submit"
                    id="submit-registration-btn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 bg-zarq-primary hover:bg-zarq-primary-hover text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-emerald-950/10 hover:shadow-lg active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4 text-white" />
                    Submit Registration
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
