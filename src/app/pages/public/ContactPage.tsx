import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.subject) newErrors.subject = 'Please select a subject';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors in the form');
      return;
    }
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-12" data-testid="contact-page">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl mb-4 text-center" data-testid="contact-title">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          We're here to help. Reach out to us anytime.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center" data-testid="contact-info-email">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="text-blue-700" size={24} />
            </div>
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-gray-600">support@demobank.test</p>
          </div>
          <div className="text-center" data-testid="contact-info-phone">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="text-blue-700" size={24} />
            </div>
            <h3 className="font-semibold mb-2">Phone</h3>
            <p className="text-gray-600">1-800-DEMO-BANK</p>
          </div>
          <div className="text-center" data-testid="contact-info-address">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="text-blue-700" size={24} />
            </div>
            <h3 className="font-semibold mb-2">Address</h3>
            <p className="text-gray-600">123 Banking St, New York, NY</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl mb-6" data-testid="contact-form-title">
            Send us a Message
          </h2>
          <form onSubmit={handleSubmit} data-testid="contact-form">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block mb-2 font-medium">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="contact-name-input"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1" data-testid="contact-name-error">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 font-medium">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="contact-email-input"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1" data-testid="contact-email-error">{errors.email}</p>}
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="subject" className="block mb-2 font-medium">
                Subject *
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                data-testid="contact-subject-select"
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="support">Technical Support</option>
                <option value="account">Account Issues</option>
                <option value="feedback">Feedback</option>
              </select>
              {errors.subject && <p className="text-red-500 text-sm mt-1" data-testid="contact-subject-error">{errors.subject}</p>}
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block mb-2 font-medium">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className={`w-full px-4 py-2 border rounded ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                data-testid="contact-message-textarea"
              />
              {errors.message && <p className="text-red-500 text-sm mt-1" data-testid="contact-message-error">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition"
              data-testid="contact-submit-btn"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
