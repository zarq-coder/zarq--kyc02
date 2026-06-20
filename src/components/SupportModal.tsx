/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, HelpCircle, Calendar, Sparkles, Check, Phone } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SupportModal({ isOpen, onClose }: SupportModalProps) {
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

  const supportAreas = [
    'Internet Access & Connectivity Support',
    'Workspace Setup & Orientation',
    'Passport Application & Documentation Assistance',
    'Temporary Passport Application Support',
    'SHA Registration & Profile Assistance',
    'KRA PIN Registration Services',
    'Tax Returns Filing Assistance',
    'Online Government Services Support',
    'Document Printing, Scanning & Photocopying',
    'Email Creation & Management Assistance',
    'CV Writing & Job Application Support',
    'Video Call & Online Interview Setup',
    'General ICT and Cyber Services Assistance'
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
            id="support-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 max-w-lg w-full max-h-[85vh] sm:max-h-[80vh] flex flex-col overflow-hidden relative z-10"
            id="support-modal-card"
          >
            {/* Header bar */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                  <Sparkles className="w-5 h-5 text-zarq-primary" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm sm:text-base text-slate-800 tracking-tight leading-none">
                    Support Services
                  </h3>
                  <span className="text-[10px] text-slate-400 mt-1 block font-medium">Professional Assistance Available</span>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 -mr-2 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors focus:ring-2 focus:ring-slate-200"
                aria-label="Close dialog"
                id="close-support-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Document Content */}
            <div className="overflow-y-auto p-4 sm:p-6 text-xs sm:text-sm text-slate-600 space-y-6">
              
              {/* Introduction header snippet */}
              <div className="text-center bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <p className="font-display font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wider">
                  SUPPORT SERVICES
                </p>
                <p className="text-[10px] sm:text-xs font-semibold text-zarq-primary mt-0.5">
                  Professional Assistance Available
                </p>
                <p className="text-slate-500 text-[11px] sm:text-xs mt-2 leading-relaxed">
                  Our team is available to provide support and assistance in the following areas:
                </p>
              </div>

              {/* Support checklist areas list */}
              <div className="space-y-2">
                <div className="grid grid-cols-1 gap-2">
                  {supportAreas.map((area, index) => (
                    <div 
                      key={index} 
                      className="flex items-start gap-2.5 p-2 bg-emerald-50/30 border border-emerald-500/5 rounded-xl text-slate-700 hover:bg-emerald-50/50 transition-colors"
                    >
                      <span className="text-emerald-600 font-bold shrink-0 text-xs sm:text-sm">✅</span>
                      <span className="font-medium text-xs sm:text-sm leading-tight">{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support Hours table section */}
              <div className="border-t border-slate-100 pt-4 space-y-3">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-zarq-primary" />
                  Support Hours
                </h4>
                <div className="bg-slate-50 rounded-xl p-3 sm:p-4 text-xs sm:text-sm space-y-2 text-slate-700">
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/50">
                    <span className="font-semibold text-slate-600">Monday – Saturday</span>
                    <span className="font-mono font-bold text-slate-800 bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-sm">8:30 AM – 6:30 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="font-semibold text-slate-600">Sunday</span>
                    <span className="font-mono font-bold text-slate-800 bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-sm">11:30 AM – 6:30 PM</span>
                  </div>
                </div>
              </div>

              {/* Need Help disclaimer block */}
              <div className="border-t border-slate-100 pt-4 bg-emerald-50/10 border border-dashed border-emerald-100 p-4 rounded-2xl text-center">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1 flex items-center justify-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-zarq-primary shrink-0" />
                  Need Help?
                </h4>
                <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed font-medium">
                  Our support team is always ready to assist you and ensure you have a productive and seamless workspace experience.
                </p>
              </div>

            </div>

            {/* Footer dismissal */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-zarq-primary hover:bg-zarq-primary-hover text-white font-bold rounded-xl text-xs sm:text-xs transition shadow-sm cursor-pointer"
                id="support-close-bottom-btn"
              >
                Close Support Services
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
