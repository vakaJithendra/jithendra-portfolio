import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Briefcase,
  Layers,
  Sparkles,
  User,
  Building,
  MessageSquare,
  ChevronRight,
  Database,
  Trash2,
  Github
} from 'lucide-react';
import { sfx } from '../lib/audio';

interface Submission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  projectType: string;
  timeline: string;
  message: string;
  date: string;
  status: 'Pending' | 'Under Review' | 'Accepted';
}

interface ProjectPlannerProps {
  selectedProjectType: string;
  setSelectedProjectType: (val: string) => void;
}

export default function ProjectPlanner({
  selectedProjectType,
  setSelectedProjectType,
}: ProjectPlannerProps) {
  // Form Inputs
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');

  // UI state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [generatedTicketId, setGeneratedTicketId] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [activeTab, setActiveTab] = useState<'form' | 'history'>('form');

  // Load submissions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('jv_portfolio_submissions');
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading submissions', e);
      }
    }
  }, []);

  // Sync selected project type from modal trigger
  useEffect(() => {
    if (selectedProjectType) {
      setActiveTab('form');
    }
  }, [selectedProjectType]);

  const projectTypeOptions = [
    'SaaS Startup',
    'Restaurant Website',
    'Real Estate Website',
    'Fitness Brand',
    'Luxury Hospitality',
    'Portfolio Website',
    'Business Website',
    'E-commerce',
    'Other',
  ];


  const timelineOptions = [
    'ASAP',
    'Within 1 Week',
    '2–4 Weeks',
    '1–2 Months',
  ];

  const handleCopyEmail = () => {
    sfx.playClick();
    navigator.clipboard.writeText('vakajithendra.dev@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    sfx.playClick();
    navigator.clipboard.writeText('+918977423050');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSelectProjectType = (type: string) => {
    sfx.playClick();
    setSelectedProjectType(type);
  };

  const handleSelectTimeline = (time: string) => {
    sfx.playClick();
    setTimeline(time);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phone || !selectedProjectType || !timeline)  {
      sfx.playClick();
      alert('Please fill out all required fields marked with *');
      return;
    }

    const ticketId = `JV-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSubmission: Submission = {
      id: ticketId,
      fullName,
      email,
      phone,
      companyName: companyName || 'N/A',
      projectType: selectedProjectType,
      timeline,
      message: message || 'No message provided',
      date: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Pending',
    };

    const updatedSubmissions = [newSubmission, ...submissions];
    setSubmissions(updatedSubmissions);
    localStorage.setItem('jv_portfolio_submissions', JSON.stringify(updatedSubmissions));

    sfx.playSuccess();
    setGeneratedTicketId(ticketId);
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    sfx.playClick();
    setFullName('');
    setEmail('');
    setPhone('');
    setCompanyName('');
    setSelectedProjectType('');
    setTimeline('');
    setMessage('');
    setFormSubmitted(false);
  };

  const handleDeleteSubmission = (id: string) => {
    sfx.playClick();
    const filtered = submissions.filter((s) => s.id !== id);
    setSubmissions(filtered);
    localStorage.setItem('jv_portfolio_submissions', JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 font-sans border-t border-slate-900/60 relative">
      {/* Decorative background glows */}
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-xs font-mono font-bold text-primary tracking-wider uppercase mb-4">
            <Sparkles size={12} />
            <span>Client Conversion Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Ready To Build Something Extraordinary?
          </h2>
          <p className="text-slate-400 font-medium text-base sm:text-lg">
            Looking for a website that makes your business stand out? Let's create a premium digital experience that attracts customers and builds trust.
          </p>
        </div>

        {/* Form and Info Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Cards & Portal Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Developer Availability Card */}
            <div className="bg-slate-900/80 border border-slate-800/80 p-6 rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-bold text-slate-200 uppercase tracking-wide font-mono">
                  Currently Accepting New Projects
                </span>
              </div>

              <div className="space-y-4 text-sm text-slate-400">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-primary" />
                  <div>
                    <span className="text-slate-200 block font-semibold">Response Time:</span>
                    <span>Usually Within 24 Hours</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-primary" />
                  <div>
                    <span className="text-slate-200 block font-semibold">Location:</span>
                    <span>Andhra Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Info */}
            <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Direct Communication
              </span>

              {/* Email Copier */}
              <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 bg-slate-900 rounded-lg text-primary">
                    <Mail size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Email Address</span>
                    <a
                      href="mailto:vakajithendra.dev@gmail.com"
                      className="text-xs sm:text-sm text-slate-200 font-mono hover:text-primary transition-colors block truncate"
                    >
                      vakajithendra.dev@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer flex-shrink-0"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone Copier */}
              <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 bg-slate-900 rounded-lg text-primary">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">WhatsApp & Call</span>
                    <a
                      href="tel:+918977423050"
                      className="text-xs sm:text-sm text-slate-200 font-mono hover:text-primary transition-colors block"
                    >
                      +91 8977423050
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer flex-shrink-0"
                  title="Copy Phone"
                >
                  {copiedPhone ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>

              {/* GitHub Link */}
              <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 bg-slate-900 rounded-lg text-primary">
                    <Github size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">GitHub Profile</span>
                    <a
                      href="https://github.com/vakaJithendra"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-slate-200 font-mono hover:text-primary transition-colors block"
                    >
                      vakaJithendra
                    </a>
                  </div>
                </div>
                <a
                  href="https://github.com/vakaJithendra"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.playClick()}
                  className="p-2 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer flex-shrink-0"
                >
                  <ChevronRight size={16} />
                </a>
              </div>

            </div>

            {/* Portal Tab Buttons */}
            <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => {
                  sfx.playClick();
                  setActiveTab('form');
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'form'
                    ? 'bg-slate-950 text-primary border border-slate-800'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Send size={13} />
                <span>Project Planner</span>
              </button>
              <button
                onClick={() => {
                  sfx.playClick();
                  setActiveTab('history');
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer relative ${
                  activeTab === 'history'
                    ? 'bg-slate-950 text-primary border border-slate-800'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Database size={13} />
                <span>My Tickets ({submissions.length})</span>
                {submissions.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-primary text-slate-950 text-[9px] font-black rounded-full flex items-center justify-center shadow-md">
                    {submissions.length}
                  </span>
                )}
              </button>
            </div>

          </div>

          {/* Right Side: Tab Contents (Form vs History) */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-md relative min-h-[600px]">
            
            <AnimatePresence mode="wait">
              {activeTab === 'form' ? (
                <motion.div
                  key="form-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {!formSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      
                      {/* Name & Email Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 font-mono">
                            Full Name <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input
                              type="text"
                              required
                              placeholder="e.g. John Doe"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="w-full bg-slate-950/90 border border-slate-800 focus:border-primary/50 text-slate-200 placeholder-slate-600 text-sm pl-10 pr-4 py-3 rounded-xl outline-none transition-all focus:ring-1 focus:ring-primary/20"
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div>
                          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 font-mono">
                            Email Address <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input
                              type="email"
                              required
                              placeholder="e.g.vkajithendra.dev@gmail.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-slate-950/90 border border-slate-800 focus:border-primary/50 text-slate-200 placeholder-slate-600 text-sm pl-10 pr-4 py-3 rounded-xl outline-none transition-all focus:ring-1 focus:ring-primary/20"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Phone & Company Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Phone */}
                        <div>
                          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 font-mono">
                            Phone Number <span className="text-primary">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input
                              type="tel"
                              required
                              placeholder="e.g. +91 9876543210"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full bg-slate-950/90 border border-slate-800 focus:border-primary/50 text-slate-200 placeholder-slate-600 text-sm pl-10 pr-4 py-3 rounded-xl outline-none transition-all focus:ring-1 focus:ring-primary/20"
                            />
                          </div>
                        </div>

                        {/* Company Name */}
                        <div>
                          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 font-mono">
                            Company Name
                          </label>
                          <div className="relative">
                            <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input
                              type="text"
                              placeholder="e.g. Acme Corp (Optional)"
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              className="w-full bg-slate-950/90 border border-slate-800 focus:border-primary/50 text-slate-200 placeholder-slate-600 text-sm pl-10 pr-4 py-3 rounded-xl outline-none transition-all focus:ring-1 focus:ring-primary/20"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Project Type Chips Selector */}
                      <div>
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5 font-mono flex items-center gap-1.5">
                          <Briefcase size={12} className="text-primary" />
                          <span>Project Type <span className="text-primary">*</span></span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {projectTypeOptions.map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => handleSelectProjectType(type)}
                              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                                selectedProjectType === type
                                  ? 'bg-primary/10 text-primary border-primary/40 shadow-sm'
                                  : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:text-slate-200 hover:border-slate-700'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline Chips Selector */}
                      <div>
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5 font-mono flex items-center gap-1.5">
                          <Clock size={12} className="text-primary" />
                          <span>Timeline <span className="text-primary">*</span></span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {timelineOptions.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => handleSelectTimeline(time)}
                              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                                timeline === time
                                  ? 'bg-primary/10 text-primary border-primary/40 shadow-sm'
                                  : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:text-slate-200 hover:border-slate-700'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message Box */}
                      <div>
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5 font-mono">
                          Brief Message / Description
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3.5 top-3.5 text-slate-500" size={16} />
                          <textarea
                            rows={4}
                            placeholder="Tell me a bit about your project goals, integrations, or references..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full bg-slate-950/90 border border-slate-800 focus:border-primary/50 text-slate-200 placeholder-slate-600 text-sm pl-10 pr-4 py-3 rounded-xl outline-none transition-all focus:ring-1 focus:ring-primary/20 resize-none"
                          />
                        </div>
                      </div>

                      {/* Submit CTA Button */}
                      <button
                        type="submit"
                        onMouseEnter={() => sfx.playHover()}
                        className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-slate-950 font-black text-sm py-4 rounded-xl transition-all shadow-[0_4px_25px_rgba(var(--color-primary-rgb),0.25)] hover:shadow-[0_4px_30px_rgba(var(--color-primary-rgb),0.45)] active:scale-95 cursor-pointer uppercase tracking-wider"
                      >
                        <span>START YOUR PROJECT →</span>
                      </button>

                    </form>
                  ) : (
                    /* Submit Success Ticket state */
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex flex-col items-center justify-center text-center py-12"
                    >
                      <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mb-6 shadow-md">
                        <CheckCircle2 size={36} />
                      </div>

                      <h3 className="text-2xl font-black text-white mb-2">
                        Project Ticket Raised Successfully!
                      </h3>
                      <p className="text-slate-400 text-sm max-w-md mb-8 leading-relaxed">
                        Thank you, <span className="text-white font-bold">{fullName}</span>. Your project request has been queued in our client system. I am already reviewing your tech specs.
                      </p>

                      {/* Ticket Presentation Card */}
                      <div className="w-full max-w-sm bg-slate-950 border border-slate-800 rounded-2xl p-5 text-left mb-8 font-mono shadow-inner relative overflow-hidden">
                        {/* Decorative ticket cutouts */}
                        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-900 border border-slate-800 rounded-full" />
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-900 border border-slate-800 rounded-full" />

                        <div className="border-b border-dashed border-slate-800 pb-3 mb-3 flex justify-between items-center text-xs">
                          <span className="text-slate-500 font-bold uppercase tracking-wider">Client Ticket</span>
                          <span className="text-primary font-black">{generatedTicketId}</span>
                        </div>

                        <div className="space-y-2 text-xs text-slate-300">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Project Type:</span>
                            <span className="text-white font-bold">{selectedProjectType}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Timeline:</span>
                            <span className="text-white font-bold">{timeline}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-900 pt-2 mt-2">
                            <span className="text-slate-500">Status:</span>
                            <span className="text-emerald-400 font-bold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              Pending Review
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                        <button
                          onClick={() => {
                            sfx.playClick();
                            setActiveTab('history');
                          }}
                          className="flex-1 py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-all cursor-pointer text-center"
                        >
                          View My Tickets
                        </button>
                        <button
                          onClick={handleResetForm}
                          className="flex-1 py-3 bg-primary text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer text-center"
                        >
                          Raise Another Ticket
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                /* My Tickets History tab */
                <motion.div
                  key="history-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                      Your Queue Submissions
                    </span>
                    {submissions.length > 0 && (
                      <button
                        onClick={() => {
                          sfx.playClick();
                          if (confirm('Are you sure you want to clear your ticket history?')) {
                            setSubmissions([]);
                            localStorage.removeItem('jv_portfolio_submissions');
                          }
                        }}
                        className="flex items-center gap-1 text-[10px] text-red-400 hover:text-red-300 font-bold uppercase transition-colors cursor-pointer"
                      >
                        <Trash2 size={12} />
                        <span>Clear All</span>
                      </button>
                    )}
                  </div>

                  {submissions.length === 0 ? (
                    <div className="text-center py-16">
                      <AlertCircle className="mx-auto text-slate-600 mb-3" size={32} />
                      <span className="text-sm font-bold text-slate-300 block mb-1">No Active Tickets</span>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto mb-5">
                        You haven't submitted any project requests yet. Fill out the Project Planner form to launch your ticket.
                      </p>
                      <button
                        onClick={() => {
                          sfx.playClick();
                          setActiveTab('form');
                        }}
                        className="px-4 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg transition-all cursor-pointer"
                      >
                        Open Planner Form
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                      {submissions.map((sub) => (
                        <div
                          key={sub.id}
                          className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono relative overflow-hidden group hover:border-primary/20 transition-colors"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-primary font-black text-sm">{sub.id}</span>
                              <span className="text-[10px] text-slate-500">{sub.date}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-400">
                              <div>
                                <span className="text-slate-600">Type:</span> <span className="text-slate-200">{sub.projectType}</span>
                              </div>
                              <div>
                                <span className="text-slate-600">Timeline:</span> <span className="text-slate-200">{sub.timeline}</span>
                              </div>
                              <div>
                                <span className="text-slate-600">Client:</span> <span className="text-slate-200 truncate max-w-[100px] inline-block">{sub.fullName}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-2 border-t border-slate-900 sm:border-0 pt-2 sm:pt-0">
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              <span>{sub.status}</span>
                            </span>
                            <button
                              onClick={() => handleDeleteSubmission(sub.id)}
                              className="p-1.5 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-lg transition-all cursor-pointer"
                              title="Remove Ticket"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
