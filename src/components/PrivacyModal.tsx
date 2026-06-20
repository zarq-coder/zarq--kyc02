/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Check, Info, Lock, Eye, ArrowRight } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  // Prevent background scroll when modal is open on mobile
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 md:p-6 no-print">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            id="privacy-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 max-w-lg w-full max-h-[85vh] sm:max-h-[80vh] flex flex-col overflow-hidden relative z-10"
            id="privacy-modal-card"
          >
            {/* Header bar */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-5 h-5 text-zarq-primary" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm sm:text-base text-slate-800 tracking-tight leading-none">
                    Privacy Policy
                  </h3>
                  <span className="text-[10px] text-slate-400 mt-1 block">Zarq Work Spaces Privacy Standards</span>
                </div>
              </div>

              {/* Close Button - minimum 44px touch target */}
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 -mr-2 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors focus:ring-2 focus:ring-slate-200"
                aria-label="Close dialog"
                id="close-privacy-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Document Content */}
            <div className="overflow-y-auto p-4 sm:p-6 float-left space-y-6 text-xs sm:text-sm text-slate-600 divide-y divide-slate-100">
              
              {/* Introduction */}
              <div className="pb-4 sm:pb-5">
                <p className="leading-relaxed text-slate-700 font-medium">
                  At Zarq Work Spaces, we are committed to protecting the privacy and confidentiality of our clients and their information.
                </p>
              </div>

              {/* Section 1 */}
              <div className="pt-4 sm:pt-5 space-y-2.5">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-zarq-primary shrink-0" />
                  We collect personal information solely for:
                </h4>
                <ul className="space-y-1.5 pl-2">
                  {[
                    'Customer identification and verification',
                    'Workspace subscription management',
                    'Communication regarding services and subscriptions',
                    'Compliance with applicable laws and regulations'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-600">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 2 */}
              <div className="pt-4 sm:pt-5 space-y-2.5">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-zarq-primary shrink-0" />
                  Information We May Collect
                </h4>
                <ul className="space-y-1.5 pl-2">
                  {[
                    'Full Name',
                    'National ID/Passport Number',
                    'Mobile Phone Number',
                    'Email Address (where applicable)',
                    'Subscription Details'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-600">
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 3 */}
              <div className="pt-4 sm:pt-5 space-y-2.5">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-zarq-primary shrink-0" />
                  Data Protection Commitment
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>All customer information is treated as confidential.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>Personal data will not be sold, shared, or disclosed to third parties without consent unless required by law.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>Customer records are securely stored and protected against unauthorized access.</span>
                  </li>
                </ul>
              </div>

              {/* Section 4 */}
              <div className="pt-4 sm:pt-5 space-y-2.5 pb-2">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-zarq-primary shrink-0" />
                  Your Rights
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>Request correction of inaccurate information.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>Request access to your personal data.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>Request deletion of personal data where legally permissible.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer containing dismissal */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-zarq-primary hover:bg-zarq-primary-hover text-white font-bold rounded-xl text-xs sm:text-xs transition shadow-sm cursor-pointer"
                id="privacy-close-bottom-btn"
              >
                I Understand & Accept
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
