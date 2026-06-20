/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Home, Printer, Compass, ArrowRight, ShieldCheck } from 'lucide-react';
import { CustomerKYC, SUBSCRIPTION_PLANS } from '../types';

interface SuccessPageProps {
  customer: CustomerKYC;
  onReturnHome: () => void;
}

export default function SuccessPage({ customer, onReturnHome }: SuccessPageProps) {
  const planInfo = SUBSCRIPTION_PLANS[customer.subscriptionPlan];

  return (
    <div className="max-w-2xl mx-auto my-4 sm:my-8 px-2 sm:px-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden"
      >
        {/* Zarq Themed Header Accents */}
        <div className="h-2 bg-gradient-to-r from-zarq-primary via-emerald-500 to-emerald-600" />
        
        <div className="p-5 sm:p-12 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 text-emerald-600 mb-5 border border-emerald-100">
            <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>

          <h1 className="text-xl sm:text-[2.5rem] md:text-3xl font-display font-bold text-slate-800 tracking-tight leading-tight px-1">
            Registration Submitted Successfully
          </h1>
          <p className="mt-3 text-slate-500 text-xs sm:text-sm md:text-base leading-relaxed max-w-md mx-auto px-2">
            Thank you for registering with Zarq Workspace. Your profile is under review and you will be contacted once verification is complete.
          </p>

          <div className="mt-6 p-4 sm:p-6 bg-slate-50 rounded-xl border border-slate-100 text-left">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200">
              <div>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider block">Application ID</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-slate-700">{customer.id}</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                Under Review
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
              <div>
                <p className="text-xs font-medium text-slate-400">Applicant</p>
                <p className="font-semibold text-slate-800 mt-0.5">{customer.fullName}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Selected Plan</p>
                <p className="font-semibold text-slate-800 mt-0.5">{planInfo?.title || customer.subscriptionPlan}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Phone</p>
                <p className="font-semibold text-slate-800 mt-0.5">{customer.phoneNumber}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Date Logged</p>
                <p className="font-semibold text-slate-800 mt-0.5">
                  {new Date(customer.registrationDate).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Secure Trust Banner */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-zarq-primary" />
            <span>Zarq Secure verification network protects this private record</span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              onClick={onReturnHome}
              id="return-home-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 bg-zarq-primary hover:bg-zarq-primary-hover text-white font-semibold rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-emerald-900/10 hover:shadow-lg hover:shadow-emerald-900/20 active:scale-[0.98]"
            >
              <Home className="w-4 h-4" />
              Return to Home Page
            </button>
            
            <button
              onClick={() => window.print()}
              id="print-app-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs sm:text-sm border border-slate-200 transition-all active:scale-[0.98]"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              Print Application Receipt
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
