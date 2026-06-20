/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Search, Filter, Download, Printer, CheckCircle, 
  XCircle, FileText, Calendar, Compass, Phone, ShieldCheck, 
  Award, RefreshCw, Eye, ThumbsUp, ThumbsDown, Info, X, 
  MapPin, HelpCircle, HardDrive, DollarSign, Layers, Briefcase, Trash2
} from 'lucide-react';
import { CustomerKYC, SUBSCRIPTION_PLANS, SubscriptionPlan } from '../types';

interface AdminDashboardProps {
  customers: CustomerKYC[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function AdminDashboard({ customers, onApprove, onReject, onDelete }: AdminDashboardProps) {
  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all'); // all, today, last7, thisMonth
  
  // Selected Customer Modal for detailing/printing
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Helper calculation metrics
  const totalCustomers = customers.length;
  const pendingCount = customers.filter(c => c.status === 'pending').length;
  const approvedCount = customers.filter(c => c.status === 'approved').length;
  const rejectedCount = customers.filter(c => c.status === 'rejected').length;



  // Convert registrationDate comparison
  const filterByDate = (dateStr: string) => {
    if (dateFilter === 'all') return true;
    const registerDate = new Date(dateStr);
    const now = new Date();
    
    // Set hours to 0 to compare days
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const registerDay = new Date(registerDate.getFullYear(), registerDate.getMonth(), registerDate.getDate());
    
    if (dateFilter === 'today') {
      return registerDay.getTime() === today.getTime();
    }
    
    if (dateFilter === 'last7') {
      const sevenDaysAgo = new Date(today);
      sevenDaysAgo.setDate(today.getDate() - 7);
      return registerDay >= sevenDaysAgo;
    }

    if (dateFilter === 'thisMonth') {
      return registerDate.getMonth() === now.getMonth() && registerDate.getFullYear() === now.getFullYear();
    }

    return true;
  };

  // Filtered customers
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = 
      c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.nationalId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.nationality.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phoneNumber.includes(searchTerm) ||
      c.estateArea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.companyName && c.companyName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesPlan = planFilter === 'all' || c.subscriptionPlan === planFilter;
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesDate = filterByDate(c.registrationDate);

    return matchesSearch && matchesPlan && matchesStatus && matchesDate;
  });

  // Export Records to Excel-compatible CSV Format
  const handleExportCSV = () => {
    // CSV Header row
    const headers = [
      'Customer ID', 'Full Name', 'Phone Number', 'National ID/Passport', 
      'Nationality', 'Area of Residence', 'Subscription Plan',
      'Nature of Work', 'Company Name', 'Description of Activities', 
      'Emergency Person', 'Emergency relationship', 'Emergency Phone', 
      'Status', 'Registration Date'
    ];

    const rows = filteredCustomers.map(c => [
      c.id,
      `"${c.fullName.replace(/"/g, '""')}"`,
      `"${c.phoneNumber}"`,
      `"${c.nationalId}"`,
      c.nationality,
      `"${c.estateArea.replace(/"/g, '""')}"`,
      c.subscriptionPlan,
      c.natureOfWork,
      `"${(c.companyName || '').replace(/"/g, '""')}"`,
      `"${c.descriptionOfActivities.replace(/"/g, '""').replace(/\n/g, ' ')}"`,
      `"${(c.emergencyContact?.fullName || '').replace(/"/g, '""')}"`,
      `"${c.emergencyContact?.relationship || ''}"`,
      `"${c.emergencyContact?.phoneNumber || ''}"`,
      c.status.toUpperCase(),
      c.registrationDate
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Zarq_KYC_Subscribers_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  return (
    <div className="space-y-6">
      
      {/* 3 STUNNING TOP STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between group">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest block">Total Subscribed</span>
            <p className="text-[2.5rem] font-extrabold font-display text-slate-800 leading-none">{totalCustomers}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100/80 flex items-center justify-center text-slate-500 group-hover:bg-slate-100/50 group-hover:text-slate-800 transition-colors duration-200">
            <Users className="w-4.5 h-4.5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between group">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest block">Pending Review</span>
            <p className="text-[2.5rem] font-extrabold font-display text-amber-600 leading-none">{pendingCount}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100/80 flex items-center justify-center text-amber-600 group-hover:bg-amber-100/50 transition-colors duration-200">
            <Calendar className="w-4.5 h-4.5 animate-pulse" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between group">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest block">Approved Members</span>
            <p className="text-[2.5rem] font-extrabold font-display text-emerald-600 leading-none">{approvedCount}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100/80 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-100/50 transition-colors duration-200">
            <CheckCircle className="w-4.5 h-4.5" />
          </div>
        </div>
      </div>

      {/* FILTER SEARCH WORK BAR */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-3.5 items-center justify-between">
          <div className="relative w-full lg:w-1/3">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zarq-primary/20 focus:border-zarq-primary transition-all duration-150"
              placeholder="Search by name, ID, nationality, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2.5 w-full lg:w-auto justify-start lg:justify-end">
            {/* Filter by Subscription plan */}
            <select
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50/50 hover:bg-slate-50 text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-zarq-primary/20 focus:border-zarq-primary transition-all cursor-pointer"
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
            >
              <option value="all">📁 All Plans</option>
              <option value="weekly-desk">Weekly Dedicated Desk</option>
              <option value="weekly-pc">Weekly Own Computer</option>
              <option value="monthly-desk">Monthly Dedicated Desk</option>
              <option value="monthly-pc">Monthly Own Computer</option>
            </select>

            {/* Filter by Status */}
            <select
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50/50 hover:bg-slate-50 text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-zarq-primary/20 focus:border-zarq-primary transition-all cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">⚡ All Statuses</option>
              <option value="pending">Pending Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            {/* Filter by Date */}
            <select
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50/50 hover:bg-slate-50 text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-zarq-primary/20 focus:border-zarq-primary transition-all cursor-pointer"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="all">📅 All Dates</option>
              <option value="today">Registered Today</option>
              <option value="last7">Last 7 Days</option>
              <option value="thisMonth">This Month</option>
            </select>

            {/* Export excel CRM button - elegant desktop layout */}
            <button
              onClick={handleExportCSV}
              id="export-records-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-zarq-primary hover:bg-zarq-primary-hover text-white font-bold rounded-xl text-xs transition duration-150 shadow-sm cursor-pointer ml-auto lg:ml-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Filters Active summary badge info */}
        {(planFilter !== 'all' || statusFilter !== 'all' || dateFilter !== 'all' || searchTerm) && (
          <div className="flex items-center gap-2 pt-2 border-t border-slate-50 text-[11px] text-slate-500">
            <span>Active Filter Overlays:</span>
            {searchTerm && <span className="bg-slate-100 px-2 py-0.5 rounded-full font-mono">search: "{searchTerm}"</span>}
            {planFilter !== 'all' && <span className="bg-slate-100 px-2 py-0.5 rounded-full font-mono">{planFilter}</span>}
            {statusFilter !== 'all' && <span className="bg-slate-100 px-2 py-0.5 rounded-full font-mono">{statusFilter}</span>}
            {dateFilter !== 'all' && <span className="bg-slate-100 px-2 py-0.5 rounded-full font-mono">date: {dateFilter}</span>}
            <button
              onClick={() => {
                setSearchTerm('');
                setPlanFilter('all');
                setStatusFilter('all');
                setDateFilter('all');
              }}
              className="text-zarq-primary hover:underline ml-1 font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* CORE SUBSCRIBERS TABLE & RESPONSIVE CARDS */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <Layers className="w-12 h-12 text-slate-350 mx-auto" />
            <p className="font-semibold text-slate-500">No customer records matching selected filters found.</p>
            <p className="text-xs">Adjust your search parameters or check archived registers.</p>
          </div>
        ) : (
          <div>
            {/* MOBILE LAYOUT: CARD LIST (block md:hidden) */}
            <div className="block md:hidden divide-y divide-slate-100">
              {filteredCustomers.map((cust) => {
                const plan = SUBSCRIPTION_PLANS[cust.subscriptionPlan];
                return (
                  <div key={cust.id} className="p-4 space-y-3 hover:bg-slate-50/40 transition">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-slate-400 text-[10px]">{cust.id}</span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${
                        cust.status === 'approved' 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                          : cust.status === 'rejected'
                            ? 'bg-red-50 text-red-800 border-red-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}>
                        <span className={`w-1 h-1 rounded-full ${
                          cust.status === 'approved' ? 'bg-emerald-500' : cust.status === 'rejected' ? 'bg-red-500' : 'bg-amber-500 animate-pulse'
                        }`} />
                        {cust.status.toUpperCase()}
                      </span>
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 text-sm leading-tight">{cust.fullName}</div>
                      <div className="text-slate-400 text-[10px] mt-0.5 flex flex-wrap items-center gap-1">
                        <span>{cust.nationality}</span>
                        <span>•</span>
                        <span>ID: {cust.nationalId}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-2 px-3 bg-slate-50/50 rounded-xl border border-slate-100 text-left">
                      <div>
                        <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Selected Plan</span>
                        <span className="font-bold text-slate-800 text-[11px] leading-tight block truncate">{plan?.title || cust.subscriptionPlan}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Mobile & Area</span>
                        <span className="font-semibold text-slate-800 text-[11px] block">{cust.phoneNumber}</span>
                        <span className="text-[10px] text-slate-500 block truncate mt-0.5">{cust.estateArea}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span>Registered on {new Date(cust.registrationDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>

                    {/* ACTION BUTTONS FOR SMALL SCREEN */}
                    <div className="flex flex-wrap gap-2 pt-1.5">
                      <button
                        onClick={() => setSelectedCustomerId(cust.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-500" />
                        Details
                      </button>
                      
                      {deleteConfirmId === cust.id ? (
                        <div className="flex items-center gap-2 w-full bg-red-50 border border-red-100 p-2 rounded-xl mt-1">
                          <span className="text-[10px] text-red-700 font-bold mr-auto">Confirm delete?</span>
                          <button
                            onClick={() => {
                              onDelete(cust.id);
                              setDeleteConfirmId(null);
                            }}
                            className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition"
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-[10px] font-bold transition"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(cust.id)}
                          className="flex-initial inline-flex items-center justify-center p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition"
                          title="Delete Customer Profile"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      
                      {cust.status === 'pending' && deleteConfirmId !== cust.id && (
                        <div className="flex gap-2 w-full mt-1">
                          <button
                            onClick={() => onApprove(cust.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition shadow-sm"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            Approve
                          </button>
                          <button
                            onClick={() => onReject(cust.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs transition shadow-sm"
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DESKTOP LAYOUT: MASTER TABULAR GRID (hidden md:block) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/75 border-b border-slate-100 text-slate-400 font-bold text-[10px] tracking-widest uppercase">
                    <th className="p-4 pl-6">Customer Code</th>
                    <th className="p-4">Full Name</th>
                    <th className="p-4">Selected Plan</th>
                    <th className="p-4">Phone / Area</th>
                    <th className="p-4">Reg Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center pr-6 font-semibold">Management Operations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {filteredCustomers.map((cust) => {
                    const plan = SUBSCRIPTION_PLANS[cust.subscriptionPlan];
                    return (
                      <tr key={cust.id} className="hover:bg-slate-50/50 transition duration-150">
                        <td className="p-4 pl-6 font-mono font-bold text-slate-400">
                          {cust.id}
                        </td>
                        <td className="p-4">
                          <div className="font-semibold text-slate-900 text-sm">{cust.fullName}</div>
                          <div className="text-slate-400 text-[10px] mt-0.5 flex flex-wrap items-center gap-1.5">
                            <span>{cust.nationality}</span>
                            <span className="text-slate-200">•</span>
                            <span>ID: {cust.nationalId}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-medium text-slate-800 text-xs">{plan?.title || cust.subscriptionPlan}</span>
                        </td>
                        <td className="p-4">
                          <div className="font-medium text-slate-800">{cust.phoneNumber}</div>
                          <div className="text-slate-400 text-[10px] mt-0.5 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                            <span className="truncate max-w-[120px]">{cust.estateArea}</span>
                          </div>
                        </td>
                        <td className="p-4 text-slate-500">
                          {new Date(cust.registrationDate).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold border ${
                            cust.status === 'approved' 
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                              : cust.status === 'rejected'
                                ? 'bg-red-50 text-red-800 border-red-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}>
                            <span className={`w-1 h-1 rounded-full ${
                              cust.status === 'approved' ? 'bg-emerald-500' : cust.status === 'rejected' ? 'bg-red-500' : 'bg-amber-500 animate-pulse'
                            }`} />
                            {cust.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4 text-center pr-6 space-y-1.5 sm:space-y-0 sm:flex sm:items-center sm:justify-center sm:gap-2">
                          {deleteConfirmId === cust.id ? (
                            <div className="flex items-center gap-2 bg-red-50 border border-red-100 py-1 px-2 rounded-lg transition duration-200">
                              <span className="text-[10px] font-bold text-red-700 font-sans">Delete?</span>
                              <button
                                onClick={() => {
                                  onDelete(cust.id);
                                  setDeleteConfirmId(null);
                                }}
                                className="px-2.5 py-0.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded text-[9px] uppercase tracking-wider transition cursor-pointer"
                              >
                                Yes
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(null)}
                                className="px-1.5 py-0.5 bg-slate-200 hover:bg-slate-300 text-slate-750 font-bold rounded text-[9px] transition cursor-pointer"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <>
                              {/* Operation tools dropdown / inline badges */}
                              <button
                                onClick={() => setSelectedCustomerId(cust.id)}
                                className="mr-1 inline-flex items-center gap-1 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-[10px] transition"
                              >
                                <Eye className="w-3 h-3 text-slate-500" />
                                View Profile
                              </button>
                              
                              {cust.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => onApprove(cust.id)}
                                    className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-md text-[9px] transition shadow-sm"
                                  >
                                    <ThumbsUp className="w-2.5 h-2.5" />
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => onReject(cust.id)}
                                    className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md text-[9px] transition shadow-sm"
                                  >
                                    <ThumbsDown className="w-2.5 h-2.5" />
                                    Reject
                                  </button>
                                </>
                              )}

                              <button
                                onClick={() => setDeleteConfirmId(cust.id)}
                                className="inline-flex items-center justify-center p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[10px] transition cursor-pointer"
                                title="Delete Customer Record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: VIEW/PRINT PROFILE MODAL */}
      <AnimatePresence>
        {selectedCustomerId && selectedCustomer && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between no-print">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-zarq-primary" />
                  <span className="font-display font-semibold text-slate-800 text-lg">
                    Workspace Enrollment Receipt
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setTimeout(() => window.print(), 100);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold rounded-lg transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Receipt
                  </button>
                  <button
                    onClick={() => setSelectedCustomerId(null)}
                    className="p-1 px-2 hover:bg-slate-200 text-slate-500 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* OFFICIAL PRINTABLE RECEIPT CARD VIEW */}
              <div id="print-area" className="p-8 space-y-6 print-card overflow-y-auto max-h-[70vh] bg-slate-50/10">
                <div className="border border-slate-200/95 rounded-2xl bg-white p-6 md:p-8 space-y-6 max-w-md mx-auto shadow-sm border-dashed">
                  {/* Header receipt info */}
                  <div className="text-center pb-5 border-b border-dashed border-slate-200 space-y-1.5">
                    <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest no-print mb-1">
                      <Award className="w-3 h-3 text-emerald-600" />
                      Space Receipt
                    </div>
                    <h2 className="text-lg font-extrabold uppercase tracking-wider text-slate-850 font-display leading-none">ZARQ WORKSPACE</h2>
                    <p className="text-[10px] text-slate-400">P.O. Box • Nairobi, Kenya • kyc@zarqspace.com</p>
                    
                    <div className="pt-2 text-[10px] font-mono text-slate-500 leading-tight">
                      <div>RECEIPT #: ZRQ-REC-{(selectedCustomer.id || "").substring(0, 8).toUpperCase()}</div>
                      <div>DATE ISSUED: {new Date(selectedCustomer.registrationDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                      <div>TIME: {new Date(selectedCustomer.registrationDate).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                  </div>

                  {/* Member Details */}
                  <div className="text-xs space-y-2 bg-slate-50/50 p-4 border border-slate-100 rounded-xl">
                    <div className="text-center font-mono text-[9px] text-slate-400 font-bold tracking-widest uppercase pb-1 border-b border-slate-100 mb-2">
                      Member Account Dossier
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold text-[10px]">FULL NAME:</span>
                      <span className="font-bold text-slate-850 text-right uppercase">{selectedCustomer.fullName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold text-[10px]">DOC/PASS ID:</span>
                      <span className="font-semibold text-slate-700">{selectedCustomer.nationalId} ({selectedCustomer.nationality})</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold text-[10px]">CONTACT PHONE:</span>
                      <span className="font-semibold text-slate-700">{selectedCustomer.phoneNumber}</span>
                    </div>
                  </div>

                  {/* Itemization */}
                  <div className="border-t border-b border-dashed border-slate-200 py-4 text-xs space-y-2.5">
                    <div className="flex justify-between font-bold text-slate-800 text-[10px] uppercase tracking-wider">
                      <span>Allocated Space Item</span>
                      <span>Period Rate</span>
                    </div>
                    <div className="flex justify-between text-slate-700 font-semibold text-[11px] items-start gap-4">
                      <span className="truncate">{SUBSCRIPTION_PLANS[selectedCustomer.subscriptionPlan]?.title || selectedCustomer.subscriptionPlan}</span>
                      <span className="font-bold text-slate-900 shrink-0">{SUBSCRIPTION_PLANS[selectedCustomer.subscriptionPlan]?.price || '$0'}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 italic mt-1 bg-slate-50 p-1.5 rounded">
                      * Period Term Option: {SUBSCRIPTION_PLANS[selectedCustomer.subscriptionPlan]?.duration || 'per standard term'}
                    </div>
                  </div>

                  {/* Seal / Approved Stamp */}
                  <div className="pt-2 select-none flex flex-col items-center justify-center space-y-1.5">
                    <div className="relative border border-emerald-500/30 rounded-md px-2 py-0.5 flex items-center justify-center gap-1 rotate-1 bg-emerald-50 text-emerald-800 font-extrabold uppercase text-[9px] tracking-wider shadow-sm">
                      <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                      Approved Onboarding
                    </div>
                    <span className="text-[8px] text-slate-400 text-center block">Signature on Terms & Onsite Regulations Active</span>
                  </div>

                  {/* Signature block */}
                  <div className="pt-5 grid grid-cols-2 gap-4 text-center mt-2 text-[9px]">
                    <div className="space-y-4">
                      <div className="h-0.5 bg-slate-200 w-full" />
                      <span className="text-slate-400 font-bold uppercase tracking-wider block">Authorized Zarq Officer</span>
                    </div>
                    <div className="space-y-4">
                      <div className="h-0.5 bg-slate-200 w-full" />
                      <span className="text-slate-400 font-bold uppercase tracking-wider block">Member Signature</span>
                    </div>
                  </div>

                  {/* Bottom notes */}
                  <div className="text-center pt-3 text-[9px] text-slate-400 leading-relaxed font-mono">
                    <span>Thank you for choosing Zarq Workspace. Present this receipt at security desks for desk key allotment.</span>
                  </div>
                </div>
              </div>

              {/* Action operations in modal */}
              <div className="no-print p-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  {deleteConfirmId === selectedCustomer.id ? (
                  <div className="flex items-center gap-2.5 bg-red-50 border border-red-100 py-1.5 px-3 rounded-xl">
                      <span className="text-[10px] font-bold text-red-700">Confirm permanent deletion?</span>
                      <button
                        onClick={() => {
                          onDelete(selectedCustomer.id);
                          setDeleteConfirmId(null);
                          setSelectedCustomerId(null);
                        }}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-[10px] transition cursor-pointer font-sans"
                      >
                        Yes, Delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] transition cursor-pointer font-sans"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(selectedCustomer.id)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-xl text-xs transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Customer
                    </button>
                  )}
                </div>

                <div className="flex gap-2 justify-end">
                  {selectedCustomer.status === 'pending' && (
                    <>
                      <button
                        onClick={() => {
                          onReject(selectedCustomer.id);
                          setSelectedCustomerId(null);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-[10px] transition cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject Application
                      </button>
                      <button
                        onClick={() => {
                          onApprove(selectedCustomer.id);
                          setSelectedCustomerId(null);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] transition cursor-pointer shadow-sm shadow-emerald-700/5"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Approve Application
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
