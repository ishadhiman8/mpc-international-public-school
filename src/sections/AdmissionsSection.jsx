import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, User, Phone, Mail, GraduationCap, Send, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import { getAcademicSession } from '../utils/academicSession';
import { schoolInfo } from '../data/navigation';

const { sessionString } = getAcademicSession();

const steps = [
  {
    step: '01',
    title: 'Submit Enquiry',
    desc: 'Fill out our quick admission inquiry form with parent & child details.'
  },
  {
    step: '02',
    title: 'Campus Tour',
    desc: 'Schedule a visit to our Karmaha Dhani, District Maharajganj campus to experience our environment.'
  },
  {
    step: '03',
    title: 'Final Registration',
    desc: `Submit required documents and secure your seat for Session ${sessionString}.`
  }
];

const AdmissionsSection = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    grade: 'Play Group / Pre-Nursery',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.parentName || !formData.phone || !formData.childName) {
      setStatus({ loading: false, success: false, error: 'Please fill in all required fields (*).' });
      return;
    }

    setStatus({ loading: true, success: false, error: '' });

    const phoneNumber = (schoolInfo.whatsappPhone || '91827981XXXX').replace(/[^0-9]/g, '');

    let text = `*New Admission Inquiry - MPC International Public School*\n\n`;
    text += `👤 *Parent/Guardian:* ${formData.parentName}\n`;
    text += `📞 *Phone:* ${formData.phone}\n`;
    if (formData.email) text += `📧 *Email:* ${formData.email}\n`;
    text += `👶 *Child's Name:* ${formData.childName}\n`;
    text += `🏫 *Class Seeking:* ${formData.grade}\n`;
    if (formData.message) text += `💬 *Message:* ${formData.message}\n`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      setStatus({ loading: false, success: true, error: '' });
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setFormData({
        parentName: '',
        phone: '',
        email: '',
        childName: '',
        grade: 'Play Group / Pre-Nursery',
        message: ''
      });
    }, 600);
  };

  return (
    <section className="py-16 md:py-24 bg-bsa-bg-light relative overflow-hidden">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow={`ADMISSIONS SESSION ${sessionString}`}
          title="Begin Your Child's Journey"
          highlight="With Us"
          highlightColor="primary"
          subtitle="Give your child an environment where academic excellence, curiosity, and character grow together."
        />

        {/* 3-Step Process Cards */}
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 mt-8"
        >
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeIn('up', idx * 0.15)}
              className="p-8 rounded-2xl bg-white shadow-sm border border-bsa-primary/10 relative group"
            >
              <div className="text-3xl font-bold text-bsa-primary/20 mb-3 font-heading group-hover:text-bsa-secondary transition-colors">
                {item.step}
              </div>
              <h4 className="text-xl font-bold text-bsa-primary mb-2 font-heading">
                {item.title}
              </h4>
              <p className="text-sm text-bsa-muted leading-relaxed font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Admission Form Box */}
        <div className="bg-bsa-primary rounded-3xl p-8 sm:p-12 text-white shadow-bsa-elevated relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-bsa-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Form Description */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-bsa-accent text-xs font-bold uppercase tracking-widest border border-white/20">
                <Sparkles className="w-4 h-4" />
                <span>ONLINE ENQUIRY FORM</span>
              </div>

              <h4 className="text-3xl font-bold text-white leading-tight font-heading">
                Apply For Admission Inquiry Today
              </h4>

              <p className="text-sm text-bsa-bg-light/90 leading-relaxed font-sans">
                Our admissions office is open Monday to Saturday (8:00 AM – 2:00 PM). Fill out this form and our academic team will reach out promptly.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 text-sm text-bsa-bg-light">
                  <CheckCircle2 className="w-5 h-5 text-bsa-accent" />
                  <span>Classes Available: Pre-Nursery up to Class 8th</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-bsa-bg-light">
                  <CheckCircle2 className="w-5 h-5 text-bsa-accent" />
                  <span>Safe School Transport across Karmaha Dhani & District Maharajganj</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-bsa-bg-light">
                  <CheckCircle2 className="w-5 h-5 text-bsa-accent" />
                  <span>Rigorous Academic & Ethical Curriculum</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7 bg-white text-bsa-primary rounded-2xl p-6 sm:p-8 shadow-lg border border-bsa-primary/10">
              
              {status.success ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-bsa-green/10 text-bsa-green flex items-center justify-center mx-auto border border-bsa-green/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-bsa-primary font-heading">Inquiry Received!</h4>
                  <p className="text-sm text-bsa-muted max-w-md mx-auto font-sans">
                    Thank you for reaching out to MPC International Public School. Our admission desk will contact you at <strong>{formData.phone}</strong> shortly.
                  </p>
                  <Button variant="primary" size="sm" onClick={() => setStatus({ loading: false, success: false, error: '' })}>
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  
                  {status.error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl font-bold">
                      {status.error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-bsa-primary mb-1">
                        Parent / Guardian Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                        <input
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleChange}
                          placeholder="e.g. Rajesh Sharma"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-bsa-primary mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 827981XXXX"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-bsa-primary mb-1">
                        Email Address (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="parent@example.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-bsa-primary mb-1">
                        Child's Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                        <input
                          type="text"
                          name="childName"
                          value={formData.childName}
                          onChange={handleChange}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-bsa-primary mb-1">
                      Seeking Admission For Class *
                    </label>
                    <div className="relative">
                      <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                      <select
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none bg-white"
                      >
                        <option>Play Group / Pre-Nursery</option>
                        <option>Nursery</option>
                        <option>LKG / UKG</option>
                        <option>Class 1st to 3rd</option>
                        <option>Class 4th to 5th</option>
                        <option>Class 6th to 8th</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-bsa-primary mb-1">
                      Message / Additional Note
                    </label>
                    <textarea
                      name="message"
                      rows="2"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Any specific query regarding transport, fees, or campus tour..."
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-sm font-medium outline-none"
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    icon={FaWhatsapp}
                    className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white border-[#25D366]"
                    disabled={status.loading}
                  >
                    {status.loading ? 'Opening WhatsApp...' : 'Submit Admission Inquiry via WhatsApp'}
                  </Button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AdmissionsSection;
