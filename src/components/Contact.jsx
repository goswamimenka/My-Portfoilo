import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin, User } from 'lucide-react';
import { toast } from 'sonner';

import { CONTACT } from '../data/mock';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Thanks for your message! I'll get back to you soon.");
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Is the backend server running?");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-10 px-4 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest border border-orange-100">
            <Send size={14} />
            <span>Contact</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal">Let's Work Together</h2>
          <div className="w-16 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              I'm currently open to new opportunities — whether it's a full-time role, freelance project, or just a tech chat. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 bg-orange-50/50 border border-orange-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400">Email</h4>
                  <a href={`mailto:${CONTACT.email}`} className="text-charcoal font-bold hover:text-orange-500 transition-colors">{CONTACT.email}</a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 bg-orange-50/50 border border-orange-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400">Phone</h4>
                  <a href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`} className="text-charcoal font-bold hover:text-orange-500 transition-colors">{CONTACT.phone}</a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 bg-orange-50/50 border border-orange-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400">Location</h4>
                  <p className="text-charcoal font-bold">{CONTACT.location}</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <a href={CONTACT.github} className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-200 text-charcoal rounded-full font-bold shadow-sm hover:border-orange-300 hover:text-orange-500 transition-all">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                <span>GitHub</span>
              </a>
              <a href={CONTACT.linkedin} className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-200 text-charcoal rounded-full font-bold shadow-sm hover:border-orange-300 hover:text-orange-500 transition-all">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-white p-10 border border-gray-100 rounded-3xl shadow-xl shadow-orange-100/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                    <User size={16} className="text-gray-400" />
                    <span>Name</span>
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    className="w-full px-5 py-4 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-gray-50 focus:bg-white text-charcoal placeholder-gray-400"
                    placeholder="Your name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                    <Mail size={16} className="text-gray-400" />
                    <span>Email</span>
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    className="w-full px-5 py-4 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-gray-50 focus:bg-white text-charcoal placeholder-gray-400"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-bold text-gray-700">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  className="w-full px-5 py-4 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-gray-50 focus:bg-white text-charcoal placeholder-gray-400"
                  placeholder="What's this about?"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-gray-700">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  className="w-full px-5 py-4 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none bg-gray-50 focus:bg-white text-charcoal placeholder-gray-400"
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-orange-600 transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-orange-200"
              >
                {!isSubmitting && <Send size={18} />}
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
          
        </div>

      </div>
    </section>
  );
}
