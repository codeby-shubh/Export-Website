import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: '',
    subject: '',
    message: '',
    urgency: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'quote', label: 'Request a Quote' },
    { value: 'tracking', label: 'Shipment Tracking Issue' },
    { value: 'documentation', label: 'Documentation Support' },
    { value: 'customs', label: 'Customs & Compliance' },
    { value: 'billing', label: 'Billing Question' },
    { value: 'partnership', label: 'Partnership Opportunity' },
    { value: 'feedback', label: 'Feedback & Suggestions' }
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Low - General inquiry' },
    { value: 'medium', label: 'Medium - Need response within 24 hours' },
    { value: 'high', label: 'High - Urgent shipment issue' },
    { value: 'critical', label: 'Critical - Emergency requiring immediate attention' }
  ];

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData?.inquiryType) {
      newErrors.inquiryType = 'Please select an inquiry type';
    }

    if (!formData?.subject?.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData?.message?.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData?.message?.trim()?.length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }

    if (!formData?.urgency) {
      newErrors.urgency = 'Please select urgency level';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        inquiryType: '',
        subject: '',
        message: '',
        urgency: ''
      });

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 2000);
  };

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Send Us a Message
            </h2>
            <p className="text-lg text-muted-foreground">
              Fill out the form below and our team will get back to you within 4 business hours.
            </p>
          </div>

          {submitSuccess && (
            <div className="mb-8 p-4 bg-success/10 border border-success rounded-lg flex items-start gap-3">
              <Icon name="CheckCircle" size={24} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-success mb-1">Message Sent Successfully!</h3>
                <p className="text-sm text-foreground">
                  Thank you for contacting us. We've received your message and will respond within 4 business hours.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="card-elevated space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData?.name}
                onChange={handleChange}
                error={errors?.name}
                required
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                placeholder="john.doe@company.com"
                value={formData?.email}
                onChange={handleChange}
                error={errors?.email}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                placeholder="+1 (555) 000-0000"
                value={formData?.phone}
                onChange={handleChange}
                error={errors?.phone}
                required
              />

              <Input
                label="Company Name"
                type="text"
                name="company"
                placeholder="Your Company Ltd."
                value={formData?.company}
                onChange={handleChange}
                description="Optional"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Inquiry Type"
                options={inquiryTypes}
                value={formData?.inquiryType}
                onChange={(value) => handleSelectChange('inquiryType', value)}
                placeholder="Select inquiry type"
                error={errors?.inquiryType}
                required
              />

              <Select
                label="Urgency Level"
                options={urgencyLevels}
                value={formData?.urgency}
                onChange={(value) => handleSelectChange('urgency', value)}
                placeholder="Select urgency level"
                error={errors?.urgency}
                required
              />
            </div>

            <Input
              label="Subject"
              type="text"
              name="subject"
              placeholder="Brief description of your inquiry"
              value={formData?.subject}
              onChange={handleChange}
              error={errors?.subject}
              required
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Message <span className="text-error">*</span>
              </label>
              <textarea
                name="message"
                rows="6"
                placeholder="Please provide detailed information about your inquiry..."
                value={formData?.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-md border ${
                  errors?.message ? 'border-error' : 'border-border'
                } bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all`}
              />
              {errors?.message && (
                <p className="mt-1 text-sm text-error">{errors?.message}</p>
              )}
              <p className="mt-1 text-xs text-muted-foreground">
                Minimum 20 characters required
              </p>
            </div>

            <div className="flex items-start gap-3 p-4 bg-info/10 border border-info/20 rounded-lg">
              <Icon name="Info" size={20} color="var(--color-info)" className="flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground">
                For urgent shipment issues requiring immediate attention, please call our emergency hotline at <strong>+1 (800) 555-0199</strong> for guaranteed 15-minute response time.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                variant="default"
                size="lg"
                loading={isSubmitting}
                iconName="Send"
                iconPosition="right"
                className="flex-1 bg-accent hover:bg-accent/90"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="flex-1"
              >
                Call Instead
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;