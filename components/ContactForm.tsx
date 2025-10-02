import React, { useState } from 'react';
import { ContactInfo } from '../types';

interface ContactFormProps {
  onGenerate: (contact: ContactInfo) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onGenerate }) => {
  const [contact, setContact] = useState<ContactInfo>({
    name: '',
    phone: '',
    email: '',
    organization: '',
    website: '',
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  
  const isFormValid = contact.name.trim() !== '' || contact.phone.trim() !== '' || contact.email.trim() !== '';

  const validateEmail = (email: string): boolean => {
    if (!email) return true; // Empty is valid (optional field)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    if (!phone) return true; // Empty is valid (optional field)
    // Allow digits, spaces, dashes, parentheses, and + sign
    const phoneRegex = /^[\d\s()+-]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 7;
  };

  const validateWebsite = (website: string): boolean => {
    if (!website) return true; // Empty is valid (optional field)
    try {
      const url = new URL(website);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContact((prev) => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: {[key: string]: string} = {};
    
    // Validate email
    if (contact.email && !validateEmail(contact.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Validate phone
    if (contact.phone && !validatePhone(contact.phone)) {
      newErrors.phone = 'Please enter a valid phone number (at least 7 digits)';
    }
    
    // Validate website
    if (contact.website && !validateWebsite(contact.website)) {
      newErrors.website = 'Please enter a valid URL (http:// or https://)';
    }
    
    // Check if at least one required field is filled
    if (!isFormValid) {
      newErrors.general = 'Please fill in at least Name, Phone, or Email';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    onGenerate(contact);
  };

  const getInputStyle = (fieldName: string) => {
    return `mt-1 w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 sm:text-sm ${
      errors[fieldName] 
        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
        : 'border-gray-300 focus:ring-purple-500 focus:border-purple-500'
    }`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.general && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{errors.general}</p>
        </div>
      )}
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-600">Full Name</label>
        <input type="text" name="name" id="name" value={contact.name} onChange={handleChange} className={getInputStyle('name')} placeholder="John Doe"/>
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-600">Phone Number</label>
        <input type="tel" name="phone" id="phone" value={contact.phone} onChange={handleChange} className={getInputStyle('phone')} placeholder="+1-202-555-0103"/>
        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-600">Email Address</label>
        <input type="text" name="email" id="email" value={contact.email} onChange={handleChange} className={getInputStyle('email')} placeholder="john.doe@example.com"/>
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>
      
      <div>
        <label htmlFor="organization" className="block text-sm font-medium text-slate-600">Organization</label>
        <input type="text" name="organization" id="organization" value={contact.organization} onChange={handleChange} className={getInputStyle('organization')} placeholder="Example Inc."/>
      </div>
      
      <div>
        <label htmlFor="website" className="block text-sm font-medium text-slate-600">Website</label>
        <input type="text" name="website" id="website" value={contact.website} onChange={handleChange} className={getInputStyle('website')} placeholder="https://www.example.com"/>
        {errors.website && <p className="mt-1 text-sm text-red-600">{errors.website}</p>}
      </div>

      <p className="text-xs text-slate-500 pt-2">At least one of Name, Phone, or Email is required.</p>

      <button
        type="submit"
        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed"
        disabled={!isFormValid}
      >
        Generate QR Code
      </button>
    </form>
  );
};

export default ContactForm;