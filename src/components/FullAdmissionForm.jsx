import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Calendar,
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  Bus,
  FileText,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Send,
  Printer,
  Sparkles,
  Heart,
  Users,
  AlertCircle,
  HelpCircle,
  MessageCircle
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Button from './Button';
import { schoolInfo } from '../data/navigation';
import { getAcademicSession } from '../utils/academicSession';

const STEPS = [
  { id: 1, title: 'Student Info', icon: User, subtitle: 'Child details & grade' },
  { id: 2, title: 'Parent Details', icon: Users, subtitle: 'Guardian contact & info' },
  { id: 3, title: 'Address & Bus', icon: MapPin, subtitle: 'Location & transport' },
  { id: 4, title: 'Review & Submit', icon: CheckCircle2, subtitle: 'Final verification' }
];

const FullAdmissionForm = () => {
  const { startYear, sessionString, fullSessionString } = getAcademicSession();
  const [currentStep, setCurrentStep] = useState(1);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    // Step 1: Student
    studentFullName: '',
    dob: '',
    gender: 'Male',
    gradeApplying: 'Play Group / Pre-Nursery',
    bloodGroup: 'Unknown',
    aadhaarNumber: '',
    category: 'General',

    // Step 2: Parent / Guardian
    fatherName: '',
    fatherOccupation: '',
    motherName: '',
    motherOccupation: '',
    primaryPhone: '',
    whatsappPhone: '',
    email: '',
    altPhone: '',

    // Step 3: Address & Transport
    residentialAddress: '',
    cityTown: 'Karmaha Dhani',
    state: 'Uttar Pradesh',
    pincode: '',
    needTransport: 'No',
    pickupPoint: '',

    // Step 4: History & Declaration
    previousSchool: '',
    lastGradePassed: '',
    medicalNotes: '',
    howHeard: 'Word of Mouth / Referral',
    declarationAccepted: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (formError) setFormError('');
  };

  const validateStep = (step) => {
    if (step === 1) {
      if (!formData.studentFullName.trim()) return "Please enter the student's full name.";
      if (!formData.dob) return "Please select the date of birth.";
      if (!formData.gradeApplying) return "Please select the grade applying for.";
    }
    if (step === 2) {
      if (!formData.fatherName.trim()) return "Please enter Father's / Guardian's name.";
      if (!formData.motherName.trim()) return "Please enter Mother's name.";
      if (!formData.primaryPhone.trim() || formData.primaryPhone.length < 10) {
        return "Please enter a valid 10-digit primary phone number.";
      }
    }
    if (step === 3) {
      if (!formData.residentialAddress.trim()) return "Please enter the residential address.";
      if (!formData.cityTown.trim()) return "Please enter city or village name.";
      if (formData.needTransport === 'Yes' && !formData.pickupPoint.trim()) {
        return "Please specify the preferred transport pickup point.";
      }
    }
    if (step === 4) {
      if (!formData.declarationAccepted) {
        return "Please accept the parent declaration before submitting.";
      }
    }
    return null;
  };

  const handleNext = () => {
    const error = validateStep(currentStep);
    if (error) {
      setFormError(error);
      return;
    }
    setFormError('');
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setFormError('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateStep(4);
    if (error) {
      setFormError(error);
      return;
    }

    setIsSubmitting(true);
    setFormError('');

    const refCode = `MPC-${startYear}-${Math.floor(1000 + Math.random() * 9000)}`;
    const phoneNumber = (schoolInfo.whatsappPhone || '91827981XXXX').replace(/[^0-9]/g, '');

    let text = `*NEW STUDENT ADMISSION REGISTRATION*\n`;
    text += `*MPC International Public School (Session ${fullSessionString})*\n`;
    text += `------------------------------------\n`;
    text += `📋 *Application Ref:* ${refCode}\n\n`;

    text += `👶 *STUDENT INFORMATION*\n`;
    text += `• *Full Name:* ${formData.studentFullName}\n`;
    text += `• *Date of Birth:* ${formData.dob}\n`;
    text += `• *Gender:* ${formData.gender}\n`;
    text += `• *Grade Applying:* ${formData.gradeApplying}\n`;
    if (formData.bloodGroup && formData.bloodGroup !== 'Unknown') text += `• *Blood Group:* ${formData.bloodGroup}\n`;
    if (formData.aadhaarNumber) text += `• *Aadhaar No:* ${formData.aadhaarNumber}\n`;
    if (formData.category) text += `• *Category:* ${formData.category}\n`;

    text += `\n👨‍👩‍👧 *PARENT / GUARDIAN DETAILS*\n`;
    text += `• *Father's Name:* ${formData.fatherName} (${formData.fatherOccupation || 'N/A'})\n`;
    text += `• *Mother's Name:* ${formData.motherName} (${formData.motherOccupation || 'N/A'})\n`;
    text += `• *Primary Mobile:* ${formData.primaryPhone}\n`;
    if (formData.whatsappPhone) text += `• *WhatsApp Mobile:* ${formData.whatsappPhone}\n`;
    if (formData.altPhone) text += `• *Alternate Mobile:* ${formData.altPhone}\n`;
    if (formData.email) text += `• *Email:* ${formData.email}\n`;

    text += `\n📍 *RESIDENTIAL ADDRESS & TRANSPORT*\n`;
    text += `• *Address:* ${formData.residentialAddress}, ${formData.cityTown}, ${formData.state} - ${formData.pincode}\n`;
    text += `• *School Bus Required:* ${formData.needTransport}\n`;
    if (formData.needTransport === 'Yes' && formData.pickupPoint) {
      text += `• *Preferred Pickup Point:* ${formData.pickupPoint}\n`;
    }

    if (formData.previousSchool) {
      text += `\n🏫 *PREVIOUS SCHOOLING*\n`;
      text += `• *Previous School:* ${formData.previousSchool} (Class Passed: ${formData.lastGradePassed || 'N/A'})\n`;
    }
    if (formData.medicalNotes) {
      text += `• *Medical Notes:* ${formData.medicalNotes}\n`;
    }

    text += `\n------------------------------------\n`;
    text += `Please confirm receipt and guide on physical document verification. Thank you!`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      setSubmittedRef(refCode);
      setIsSubmitting(false);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }, 500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
      
      {/* Container Box */}
      <div className="bg-white rounded-3xl shadow-bsa-card border border-bsa-primary/10 overflow-hidden">
        
        {/* Header Banner */}
        <div className="bg-bsa-primary text-white p-5 sm:p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 border border-white/10 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 border border-bsa-accent/20 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-bsa-accent text-[10px] sm:text-xs font-extrabold uppercase tracking-widest mb-2 border border-bsa-accent/30">
                <Sparkles className="w-3.5 h-3.5" /> Official Application Form
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white font-heading tracking-tight">
                Student Admission Registration Form
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 font-medium mt-1 font-sans">
                Academic Session {fullSessionString} • Government Recognized • Karmaha Dhani, District Maharajganj
              </p>
            </div>

            {submittedRef && (
              <div className="bg-bsa-accent/20 border border-bsa-accent/40 p-3 rounded-2xl text-right shrink-0">
                <span className="text-[10px] uppercase font-extrabold text-bsa-accent block">Registration Ref #</span>
                <span className="text-lg sm:text-xl font-black text-white font-mono">{submittedRef}</span>
              </div>
            )}
          </div>

          {/* Stepper Navigation */}
          {!submittedRef && (
            <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
              {STEPS.map((step) => {
                const IconComponent = step.icon;
                const isActive = currentStep === step.id;
                const isDone = currentStep > step.id;

                return (
                  <button
                    key={step.id}
                    onClick={() => {
                      if (step.id < currentStep) setCurrentStep(step.id);
                    }}
                    type="button"
                    disabled={step.id > currentStep}
                    className={`flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl text-left transition-all ${
                      isActive
                        ? 'bg-bsa-accent text-bsa-primary font-bold shadow-md'
                        : isDone
                        ? 'bg-white/15 text-white cursor-pointer hover:bg-white/20'
                        : 'bg-white/5 text-gray-400 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-xs sm:text-sm ${
                        isActive
                          ? 'bg-bsa-primary text-bsa-accent'
                          : isDone
                          ? 'bg-bsa-green text-white'
                          : 'bg-white/10 text-gray-400'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> : `0${step.id}`}
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[11px] sm:text-xs font-extrabold truncate">{step.title}</div>
                      <div className="text-[9px] sm:text-[10px] opacity-80 truncate hidden sm:block">{step.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Error Alert */}
        {formError && (
          <div className="mx-4 sm:mx-6 mt-6 p-3.5 bg-red-50 border-l-4 border-red-500 rounded-2xl flex items-center gap-3 text-red-700 text-xs font-extrabold shadow-sm">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{formError}</span>
          </div>
        )}

        {/* SUCCESS CONFIRMATION RECEIPT */}
        {submittedRef ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 sm:p-10 space-y-6 sm:space-y-8"
          >
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-bsa-green/20 text-bsa-green flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-bsa-green" />
              </div>
              <span className="inline-block px-3 py-1 bg-bsa-green/10 text-bsa-green font-extrabold text-xs rounded-full uppercase tracking-wider">
                Registration Sent via WhatsApp
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading">
                Welcome to MPC International Public School!
              </h3>
              <p className="text-xs sm:text-sm text-bsa-darktext/80 leading-relaxed font-medium">
                Your admission application for <strong>{formData.studentFullName}</strong> (Grade:{' '}
                <strong>{formData.gradeApplying}</strong>) has been formatted and submitted on WhatsApp under Application Reference Number:
              </p>
              <div className="inline-block bg-bsa-primary text-bsa-accent text-xl sm:text-2xl font-extrabold px-6 py-2.5 rounded-2xl shadow-lg font-mono tracking-wider">
                {submittedRef}
              </div>
            </div>

            {/* Printable Application Summary Card */}
            <div className="bg-bsa-bg-neutral rounded-3xl p-5 sm:p-8 border border-bsa-primary/10 space-y-4 text-xs sm:text-sm font-sans">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <div>
                  <h4 className="font-extrabold text-bsa-primary text-base font-heading">Application Summary</h4>
                  <p className="text-xs text-gray-500">Session {sessionString} • Created on {new Date().toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs font-extrabold text-bsa-green bg-bsa-green/10 px-3 py-1 rounded-full border border-bsa-green/30">WhatsApp Sent</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="font-extrabold text-gray-500 block uppercase">Student Info</span>
                  <span className="font-extrabold text-bsa-primary text-sm block">{formData.studentFullName}</span>
                  <span className="text-gray-600 block">DOB: {formData.dob || 'N/A'} ({formData.gender})</span>
                  <span className="text-gray-600 block">Grade: {formData.gradeApplying}</span>
                </div>

                <div className="space-y-1">
                  <span className="font-extrabold text-gray-500 block uppercase">Parents / Guardians</span>
                  <span className="font-bold text-bsa-primary block">Father: {formData.fatherName}</span>
                  <span className="font-bold text-bsa-primary block">Mother: {formData.motherName}</span>
                  <span className="text-gray-600 block">Mobile: {formData.primaryPhone}</span>
                </div>

                <div className="space-y-1">
                  <span className="font-extrabold text-gray-500 block uppercase">Address & Bus</span>
                  <span className="text-bsa-primary font-semibold block">{formData.residentialAddress}, {formData.cityTown}</span>
                  <span className="text-gray-600 block">School Bus Needed: <strong>{formData.needTransport}</strong></span>
                  {formData.needTransport === 'Yes' && (
                    <span className="text-bsa-primary block">Pickup: {formData.pickupPoint}</span>
                  )}
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-bsa-primary/10 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-bsa-green shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  <strong>Next Steps:</strong> Please visit the school office at our Karmaha Dhani, District Maharajganj campus with student birth certificate photocopy, Aadhaar copies, and 4 passport-size photographs for document verification.
                </p>
              </div>
            </div>

            {/* Actions: Print / WhatsApp / New Application */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handlePrint}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-bsa-primary hover:bg-bsa-primary/90 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Printer className="w-4 h-4 text-bsa-accent" />
                <span>Print Copy</span>
              </button>

              <a
                href={`https://wa.me/${(schoolInfo.whatsappPhone || '91827981XXXX').replace(/[^0-9]/g, '')}?text=Hello!%20I%20have%20submitted%20online%20admission%20application%20Ref%20%23${submittedRef}%20for%20my%20child%20${encodeURIComponent(
                  formData.studentFullName
                )}.%20Please%20guide%20me%20on%20next%20steps.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>Resend on WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setSubmittedRef(null);
                  setCurrentStep(1);
                  setFormData({
                    studentFullName: '',
                    dob: '',
                    gender: 'Male',
                    gradeApplying: 'Play Group / Pre-Nursery',
                    bloodGroup: 'Unknown',
                    aadhaarNumber: '',
                    category: 'General',
                    fatherName: '',
                    fatherOccupation: '',
                    motherName: '',
                    motherOccupation: '',
                    primaryPhone: '',
                    whatsappPhone: '',
                    email: '',
                    altPhone: '',
                    residentialAddress: '',
                    cityTown: 'Karmaha Dhani',
                    state: 'Uttar Pradesh',
                    pincode: '',
                    needTransport: 'No',
                    pickupPoint: '',
                    previousSchool: '',
                    lastGradePassed: '',
                    medicalNotes: '',
                    howHeard: 'Word of Mouth / Referral',
                    declarationAccepted: false
                  });
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 text-bsa-primary font-extrabold text-xs sm:text-sm transition-all"
              >
                New Application
              </button>
            </div>
          </motion.div>
        ) : (
          /* MULTI-STEP FORM INPUT FIELDS */
          <form onSubmit={handleSubmit} className="p-5 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: STUDENT PROFILE */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-gray-200 pb-3">
                    <h4 className="text-lg sm:text-xl font-extrabold text-bsa-primary flex items-center gap-2 font-heading">
                      <User className="w-5 h-5 text-bsa-secondary" />
                      Step 1: Student Information
                    </h4>
                    <p className="text-xs text-gray-500 font-medium font-sans">
                      Please enter official details of the student as recorded on Birth Certificate / Aadhaar.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    
                    {/* Full Name */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Student Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          name="studentFullName"
                          value={formData.studentFullName}
                          onChange={handleChange}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* DOB */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Date of Birth *
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all bg-white"
                          required
                        />
                      </div>
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Gender *
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Male', 'Female'].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setFormData({ ...formData, gender: g })}
                            className={`py-3 rounded-xl text-xs font-extrabold border transition-all ${
                              formData.gender === g
                                ? 'bg-bsa-primary text-white border-bsa-primary shadow-sm'
                                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Grade Applying For */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Seeking Admission For Class *
                      </label>
                      <div className="relative">
                        <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <select
                          name="gradeApplying"
                          value={formData.gradeApplying}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all bg-white"
                        >
                          <option>Play Group / Pre-Nursery</option>
                          <option>Nursery</option>
                          <option>LKG</option>
                          <option>UKG</option>
                          <option>Class 1st</option>
                          <option>Class 2nd</option>
                          <option>Class 3rd</option>
                          <option>Class 4th</option>
                          <option>Class 5th</option>
                          <option>Class 6th</option>
                          <option>Class 7th</option>
                          <option>Class 8th</option>
                        </select>
                      </div>
                    </div>

                    {/* Blood Group */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Blood Group
                      </label>
                      <select
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all bg-white"
                      >
                        <option value="Unknown">Don't Know / Optional</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>

                    {/* Aadhaar Number */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Student Aadhaar No. (Optional)
                      </label>
                      <input
                        type="text"
                        name="aadhaarNumber"
                        value={formData.aadhaarNumber}
                        onChange={handleChange}
                        placeholder="12-digit Aadhaar Number"
                        maxLength="12"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Category
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all bg-white"
                      >
                        <option value="General">General</option>
                        <option value="OBC">OBC</option>
                        <option value="SC">SC</option>
                        <option value="ST">ST</option>
                        <option value="EWS">EWS</option>
                      </select>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* STEP 2: PARENTS & GUARDIANS */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-gray-200 pb-3">
                    <h4 className="text-lg sm:text-xl font-extrabold text-bsa-primary flex items-center gap-2 font-heading">
                      <Users className="w-5 h-5 text-bsa-secondary" />
                      Step 2: Parent & Guardian Details
                    </h4>
                    <p className="text-xs text-gray-500 font-medium font-sans">
                      Please provide primary contact information for academic communications and emergencies.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    
                    {/* Father Name */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Father's / Guardian Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          name="fatherName"
                          value={formData.fatherName}
                          onChange={handleChange}
                          placeholder="e.g. Ramesh Kumar Sharma"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* Father Occupation */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Father's Occupation
                      </label>
                      <input
                        type="text"
                        name="fatherOccupation"
                        value={formData.fatherOccupation}
                        onChange={handleChange}
                        placeholder="e.g. Business / Service / Teacher"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    {/* Mother Name */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Mother's Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          name="motherName"
                          value={formData.motherName}
                          onChange={handleChange}
                          placeholder="e.g. Sunita Devi"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* Mother Occupation */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Mother's Occupation
                      </label>
                      <input
                        type="text"
                        name="motherOccupation"
                        value={formData.motherOccupation}
                        onChange={handleChange}
                        placeholder="e.g. Homemaker / Service"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    {/* Primary Phone */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Primary Contact Mobile *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          name="primaryPhone"
                          value={formData.primaryPhone}
                          onChange={handleChange}
                          placeholder="+91 827981XXXX"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* WhatsApp Phone */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        WhatsApp Number
                      </label>
                      <div className="relative">
                        <FaWhatsapp className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          name="whatsappPhone"
                          value={formData.whatsappPhone}
                          onChange={handleChange}
                          placeholder="+91 827981XXXX"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Email Address (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="parent.name@example.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                        />
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* STEP 3: ADDRESS & TRANSPORT */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-gray-200 pb-3">
                    <h4 className="text-lg sm:text-xl font-extrabold text-bsa-primary flex items-center gap-2 font-heading">
                      <MapPin className="w-5 h-5 text-bsa-secondary" />
                      Step 3: Residential Address & Bus Transport
                    </h4>
                    <p className="text-xs text-gray-500 font-medium font-sans">
                      Enter home address and check if school bus pickup is needed across Karmaha Dhani & nearby areas.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    
                    {/* Full Address */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Complete Residential Address *
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <textarea
                          name="residentialAddress"
                          rows="2"
                          value={formData.residentialAddress}
                          onChange={handleChange}
                          placeholder="House No., Street / Colony Name, Village or Landmark"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                          required
                        ></textarea>
                      </div>
                    </div>

                    {/* City / Village */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        City / Village / Tehsil *
                      </label>
                      <input
                        type="text"
                        name="cityTown"
                        value={formData.cityTown}
                        onChange={handleChange}
                        placeholder="e.g. Karmaha Dhani"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                        required
                      />
                    </div>

                    {/* Pincode */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Pincode
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        placeholder="e.g. 273303"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    {/* Transport Facility */}
                    <div className="sm:col-span-2 bg-bsa-bg-neutral p-4 sm:p-5 rounded-2xl border border-bsa-primary/10 space-y-3">
                      <div className="flex items-center gap-2">
                        <Bus className="w-5 h-5 text-bsa-primary" />
                        <label className="text-sm font-extrabold text-bsa-primary">
                          Require School Bus / Transport Facility?
                        </label>
                      </div>

                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-700 cursor-pointer">
                          <input
                            type="radio"
                            name="needTransport"
                            value="Yes"
                            checked={formData.needTransport === 'Yes'}
                            onChange={handleChange}
                            className="w-4 h-4 text-bsa-primary accent-bsa-primary"
                          />
                          Yes, Bus Facility Needed
                        </label>
                        <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-700 cursor-pointer">
                          <input
                            type="radio"
                            name="needTransport"
                            value="No"
                            checked={formData.needTransport === 'No'}
                            onChange={handleChange}
                            className="w-4 h-4 text-bsa-primary accent-bsa-primary"
                          />
                          No (Self / Parent Drop)
                        </label>
                      </div>

                      {formData.needTransport === 'Yes' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-2"
                        >
                          <label className="block text-xs font-extrabold text-bsa-primary mb-1">
                            Preferred Bus Stop / Pickup Location *
                          </label>
                          <input
                            type="text"
                            name="pickupPoint"
                            value={formData.pickupPoint}
                            onChange={handleChange}
                            placeholder="e.g. Near Karmaha Dhani Main Road"
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-bsa-primary text-sm font-medium outline-none bg-white"
                          />
                        </motion.div>
                      )}
                    </div>

                  </div>
                </motion.div>
              )}

              {/* STEP 4: ACADEMIC HISTORY & SUBMISSION */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-gray-200 pb-3">
                    <h4 className="text-lg sm:text-xl font-extrabold text-bsa-primary flex items-center gap-2 font-heading">
                      <CheckCircle2 className="w-5 h-5 text-bsa-secondary" />
                      Step 4: Academic History & Final Declaration
                    </h4>
                    <p className="text-xs text-gray-500 font-medium font-sans">
                      Review your inputs and verify previous schooling information before submitting.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    
                    {/* Previous School */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Previous School Name (If applicable)
                      </label>
                      <input
                        type="text"
                        name="previousSchool"
                        value={formData.previousSchool}
                        onChange={handleChange}
                        placeholder="e.g. Local Academy / Previous School"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    {/* Last Grade Passed */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Last Class Passed
                      </label>
                      <input
                        type="text"
                        name="lastGradePassed"
                        value={formData.lastGradePassed}
                        onChange={handleChange}
                        placeholder="e.g. UKG / Class 4th"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                    {/* How heard about MPC International Public School */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        How did you hear about MPC International Public School?
                      </label>
                      <select
                        name="howHeard"
                        value={formData.howHeard}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all bg-white"
                      >
                        <option value="Word of Mouth / Referral">Word of Mouth / Parent Referral</option>
                        <option value="Social Media (Facebook / Instagram)">Social Media (Facebook / Instagram)</option>
                        <option value="Google Search / Website">Google Search / School Website</option>
                        <option value="School Banner / Brochure">School Banner / Hoarding</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Special Medical Notes */}
                    <div>
                      <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-2">
                        Medical Notes / Allergies (If Any)
                      </label>
                      <input
                        type="text"
                        name="medicalNotes"
                        value={formData.medicalNotes}
                        onChange={handleChange}
                        placeholder="Mention any health concerns or None"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none transition-all"
                      />
                    </div>

                  </div>

                  {/* Summary Overview */}
                  <div className="bg-bsa-bg-neutral p-4 sm:p-5 rounded-2xl border border-bsa-primary/10 space-y-3 font-sans">
                    <h4 className="text-xs sm:text-sm font-extrabold text-bsa-primary uppercase tracking-wider font-heading">
                      Quick Summary Check
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-gray-700">
                      <div>
                        <span className="font-semibold block text-gray-500">Student:</span>
                        <span className="font-extrabold text-bsa-primary">{formData.studentFullName || '—'}</span>
                      </div>
                      <div>
                        <span className="font-semibold block text-gray-500">Class:</span>
                        <span className="font-extrabold text-bsa-primary">{formData.gradeApplying}</span>
                      </div>
                      <div>
                        <span className="font-semibold block text-gray-500">Father:</span>
                        <span className="font-extrabold text-bsa-primary">{formData.fatherName || '—'}</span>
                      </div>
                      <div>
                        <span className="font-semibold block text-gray-500">Phone:</span>
                        <span className="font-extrabold text-bsa-primary">{formData.primaryPhone || '—'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Declaration Checkbox */}
                  <div className="p-4 bg-white rounded-2xl border-2 border-bsa-accent/60 flex items-start gap-3 shadow-sm">
                    <input
                      type="checkbox"
                      id="declarationAccepted"
                      name="declarationAccepted"
                      checked={formData.declarationAccepted}
                      onChange={handleChange}
                      className="w-5 h-5 mt-0.5 text-bsa-primary accent-bsa-primary rounded cursor-pointer shrink-0"
                    />
                    <label htmlFor="declarationAccepted" className="text-xs text-bsa-darktext/85 leading-relaxed cursor-pointer font-medium font-sans">
                      I hereby declare that the information provided in this admission form is true and accurate to the best of my knowledge. I agree to abide by the rules and ethics of MPC International Public School, Karmaha Dhani, District Maharajganj.
                    </label>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>

            {/* Bottom Buttons Bar */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-gray-200 flex items-center justify-between gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {currentStep < STEPS.length ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 sm:px-8 py-3 rounded-xl bg-bsa-primary hover:bg-bsa-primary/90 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4 text-bsa-accent" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 sm:px-8 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Opening WhatsApp...</span>
                  ) : (
                    <>
                      <FaWhatsapp className="w-5 h-5 text-white" />
                      <span>Submit Application via WhatsApp</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

export default FullAdmissionForm;
