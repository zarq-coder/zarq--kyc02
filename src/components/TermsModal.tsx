/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Scale, Check, AlertTriangle, HelpCircle } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsModal({ isOpen, onClose }: TermsModalProps) {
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

  const generalTerms = [
    'Access to Zarq Work Spaces is granted only after successful registration and payment of applicable fees.',
    'Weekly and Monthly subscriptions are strictly on a prepaid basis.',
    'Workspace allocations are non-transferable and may only be used by the registered subscriber.',
    'Subscribers must provide accurate and up-to-date information during registration.',
  ];

  const terminationClauses = [
    'Misconduct',
    'Harassment of other users',
    'Violation of workspace policies',
    'Damage to property or equipment',
  ];

  const policyTerms = [
    'Users are responsible for safeguarding their personal belongings and devices.',
    'Illegal activities, unauthorized software installations, and misuse of internet services are strictly prohibited.',
    'Clients are expected to maintain cleanliness and respect shared facilities.',
    'Workspace subscriptions are non-refundable once activated unless otherwise approved by management.',
    'Zarq Work Spaces reserves the right to revise pricing, policies, and operating hours with prior notice.',
  ];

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
            id="terms-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 max-w-lg w-full max-h-[85vh] sm:max-h-[80vh] flex flex-col overflow-hidden relative z-10"
            id="terms-modal-card"
          >
            {/* Header bar */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <Scale className="w-5 h-5 text-zarq-primary" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm sm:text-base text-slate-800 tracking-tight leading-none">
                    Terms & Conditions
                  </h3>
                  <span className="text-[10px] text-slate-400 mt-1 block font-medium">General Terms of Use & Policies</span>
                </div>
              </div>

              {/* Close Button - minimum 44px touch target */}
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 -mr-2 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors focus:ring-2 focus:ring-slate-200"
                aria-label="Close dialog"
                id="close-terms-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Document Content */}
            <div className="overflow-y-auto p-4 sm:p-6 text-xs sm:text-sm text-slate-600 divide-y divide-slate-100">
              
              {/* Introduction & General Terms */}
              <div className="pb-4 sm:pb-5 space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-zarq-primary" />
                  General Terms of Use
                </h4>
                <ul className="space-y-2">
                  {generalTerms.map((term, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-600 leading-relaxed">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suspended/Termination rights */}
              <div className="pt-4 sm:pt-5 space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5 text-amber-700">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Zarq Work Spaces reserves the right to suspend or terminate access for:
                </h4>
                <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-3 sm:p-4">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {terminationClauses.map((clause, index) => (
                      <li key={index} className="flex items-center gap-2 text-slate-700 font-medium text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>{clause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Additional Policies */}
              <div className="pt-4 sm:pt-5 space-y-2 pb-2">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider block mb-3">
                  Workspace Standards & Conduct Policies
                </h4>
                <ul className="space-y-2.5">
                  {policyTerms.map((term, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-slate-600 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Footer dismissal */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-zarq-primary hover:bg-zarq-primary-hover text-white font-bold rounded-xl text-xs sm:text-xs transition shadow-sm cursor-pointer"
                id="terms-close-bottom-btn"
              >
                Accept & Close Terms
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
