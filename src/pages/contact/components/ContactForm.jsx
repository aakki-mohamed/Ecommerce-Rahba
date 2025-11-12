import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'general',
    message: '',
    newsletter: false,
    preferences: []
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'partnership', label: 'Partnership Opportunity' },
    { value: 'wholesale', label: 'Wholesale Request' },
    { value: 'visit', label: 'Cooperative Visit' },
    { value: 'media', label: 'Media & Press' }
  ];

  const newsletterPreferences = [
    { id: 'products', label: 'New Product Updates' },
    { id: 'stories', label: 'Artisan Stories' },
    { id: 'cultural', label: 'Cultural Content' },
    { id: 'events', label: 'Events & Workshops' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.message?.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData?.message?.trim()?.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePreferenceChange = (preferenceId, checked) => {
    setFormData(prev => ({
      ...prev,
      preferences: checked 
        ? [...prev?.preferences, preferenceId]
        : prev?.preferences?.filter(id => id !== preferenceId)
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        inquiryType: 'general',
        message: '',
        newsletter: false,
        preferences: []
      });
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-card rounded-lg p-8 text-center warm-shadow">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent Successfully!</h3>
        <p className="text-muted-foreground mb-6">
          Thank you for reaching out to Rahba Cooperative. We'll get back to you within 24 hours.
        </p>
        <Button 
          variant="outline" 
          onClick={() => setIsSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          type="text"
          name="name"
          value={formData?.name}
          onChange={handleInputChange}
          placeholder="Enter your full name"
          required
          error={errors?.name}
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData?.email}
          onChange={handleInputChange}
          placeholder="your.email@example.com"
          required
          error={errors?.email}
        />

        <Input
          label="Phone Number"
          type="tel"
          name="phone"
          value={formData?.phone}
          onChange={handleInputChange}
          placeholder="+1 (555) 123-4567"
          description="Optional - for urgent inquiries"
        />

        <Input
          label="Company/Organization"
          type="text"
          name="company"
          value={formData?.company}
          onChange={handleInputChange}
          placeholder="Your company name"
          description="Optional - for business inquiries"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Inquiry Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {inquiryTypes?.map((type) => (
            <label
              key={type?.value}
              className={`relative flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                formData?.inquiryType === type?.value
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
              }`}
            >
              <input
                type="radio"
                name="inquiryType"
                value={type?.value}
                checked={formData?.inquiryType === type?.value}
                onChange={handleInputChange}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                formData?.inquiryType === type?.value
                  ? 'border-primary' :'border-muted-foreground'
              }`}>
                {formData?.inquiryType === type?.value && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </div>
              <span className="text-sm font-medium text-foreground">{type?.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
          Message <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData?.message}
          onChange={handleInputChange}
          placeholder="Tell us about your inquiry, partnership opportunity, or how we can help you..."
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
            errors?.message ? 'border-error' : 'border-border'
          }`}
          required
        />
        {errors?.message && (
          <p className="mt-1 text-sm text-error">{errors?.message}</p>
        )}
      </div>
      

        
     
      <div className="pt-4">
        <Button
          type="submit"
          variant="default"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
          className="bg-primary hover:bg-primary/90"
        >
          {isSubmitting ? 'Sending Message...' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;