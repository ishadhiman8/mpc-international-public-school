import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';

const ContactSection = ({ headingLevel = "h2" }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    childName: '',
    grade: 'Play Group / Nursery / KG',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setStatus({ loading: false, success: false, error: 'Please enter your name and phone number.' });
      return;
    }

    setStatus({ loading: true, success: false, error: '' });

    const phoneNumber = (schoolInfo.whatsappPhone || '91827981XXXX').replace(/[^0-9]/g, '');

    let text = `*New Inquiry - MPC International Public School*\n\n`;
    text += `👤 *Name:* ${formData.name}\n`;
    text += `📞 *Phone:* ${formData.phone}\n`;
    if (formData.email) text += `📧 *Email:* ${formData.email}\n`;
    if (formData.childName) text += `👶 *Child's Name:* ${formData.childName}\n`;
    text += `🏫 *Class Seeking:* ${formData.grade}\n`;
    if (formData.message) text += `💬 *Message:* ${formData.message}\n`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      setStatus({ loading: false, success: true, error: '' });
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setFormData({ name: '', phone: '', email: '', childName: '', grade: 'Play Group / Nursery / KG', message: '' });
    }, 500);
  };

  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Contact MPC International"
          highlight="Public School"
          highlightColor="primary"
          subtitle="We welcome parents, visitors, and community members to connect with our administrative desk in Karmaha Dhani, District Maharajganj."
          as={headingLevel}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 sm:pt-12">
          
          {/* LEFT: SCHOOL CONTACT DETAILS */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-bsa-primary text-white p-6 sm:p-8 rounded-3xl shadow-bsa-card border-2 border-bsa-accent/40 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 border border-white/10 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

              <div className="space-y-2 border-b pb-2 border-gray-300/30">
                <span className="text-[11px] font-extrabold text-bsa-accent uppercase tracking-widest block font-heading">School Campus</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading">{schoolInfo.name}</h3>
                <p className="text-xs text-gray-300 font-medium font-sans">Government Recognized • Pre-Nursery to Class 8th</p>
              </div>

              <div className="space-y-6 pt-2 text-xs sm:text-sm text-gray-200 font-medium font-sans">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-bsa-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-white mb-0.5">Campus Address</div>
                    <div className="text-sm text-gray-300 leading-relaxed">{schoolInfo.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-bsa-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-white mb-0.5">Contact Helpline</div>
                    <div className="text-sm text-gray-300"><span className="font-extrabold text-bsa-accent">Call & WhatsApp:</span> {schoolInfo.phones[0]}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-bsa-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-white mb-0.5">Email Helpdesk</div>
                    <div className="text-sm text-gray-300">{schoolInfo.emails[0]}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-bsa-green shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-white mb-0.5">Office & Visiting Hours</div>
                    <div className="text-sm text-gray-300">{schoolInfo.timings}</div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="pt-4 border-t border-white/15">
                <a
                  href={schoolInfo.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <FaWhatsapp className="w-5 h-5 text-white" />
                  <span>Chat directly on WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

          {/* RIGHT: INQUIRY FORM */}
          <div className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-3xl shadow-bsa-card border border-bsa-primary/10">
            
            <h3 className="text-xl sm:text-2xl font-extrabold text-bsa-primary mb-1 font-heading">Send Us an Inquiry</h3>
            <p className="text-xs text-bsa-darktext/70 mb-6 font-medium font-sans">Have questions regarding admission, fees, or bus transport? Send a direct message below.</p>

            {status.success ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 rounded-full bg-bsa-green/20 text-bsa-green flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8 text-bsa-green" />
                </div>
                <h4 className="text-xl font-extrabold text-bsa-primary font-heading">Inquiry Sent via WhatsApp!</h4>
                <p className="text-xs text-bsa-darktext/80 font-medium">Thank you for reaching out. Our campus desk will respond to you promptly.</p>
                <Button variant="primary" size="sm" onClick={() => setStatus({ loading: false, success: false, error: '' })}>
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 font-sans">
                {status.error && (
                  <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-200">
                    {status.error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-1.5">Your Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full p-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-xs sm:text-sm font-medium outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 827981XXXX"
                      className="w-full p-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-xs sm:text-sm font-medium outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full p-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-xs sm:text-sm font-medium outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-1.5">Child's Name</label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      placeholder="Child's name"
                      className="w-full p-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-xs sm:text-sm font-medium outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-1.5">Class Seeking Admission</label>
                  <select
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-xs sm:text-sm font-medium outline-none bg-white transition-all"
                  >
                    <option>Play Group / Nursery / KG</option>
                    <option>Class 1st to 5th</option>
                    <option>Class 6th to 8th</option>
                    <option>General School Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-bsa-primary uppercase tracking-wider mb-1.5">Message Details</label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your query here..."
                    className="w-full p-3 rounded-xl border border-gray-300 focus:border-bsa-primary focus:ring-2 focus:ring-bsa-primary/20 text-xs sm:text-sm font-medium outline-none transition-all"
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  icon={FaWhatsapp}
                  className="w-72 mx-auto bg-bsa-green hover:bg-bsa-green/80 text-white/80 border-bsa-green font-black"
                  disabled={status.loading}
                >
                  {status.loading ? 'Opening WhatsApp...' : 'Send Inquiry via WhatsApp'}
                </Button>
              </form>
            )}

          </div>

        </div>

        {/* Google Maps Location Frame */}
        <div className="mt-10 sm:mt-12 rounded-3xl overflow-hidden shadow-bsa-card border-4 border-white bg-white h-72 sm:h-96 relative">
          <iframe
            title="MPC International Public School Karmaha Dhani Location Map"
            src="https://maps.google.com/maps?q=Karmaha%20Dhani%2C%20Maharajganj%2C%20Uttar%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
