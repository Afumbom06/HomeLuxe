import { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useLanguage } from '../utils/LanguageContext';

export function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t.contact.successMessage);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">{t.contact.title}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
              <h2 className="text-gray-900 mb-6">{t.contact.sendMessage}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">{t.contact.fullName} *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">{t.contact.email} *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone">{t.contact.phone} *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+237 6XX XXX XXX"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject">{t.contact.subject}</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Property Inquiry"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">{t.contact.message} *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#3B82F6] hover:bg-[#2563EB]"
                >
                  {t.contact.sendBtn}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-gray-900 mb-6">{t.contact.contactInfo}</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-gray-900 mb-1">{t.contact.officeLocation}</p>
                    <p className="text-gray-600 text-sm">
                      Bonapriso, Douala<br />
                      Littoral Region, Cameroon
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-gray-900 mb-1">{t.nav.contact}</p>
                    <p className="text-gray-600 text-sm">+237 678 901 234</p>
                    <p className="text-gray-600 text-sm">+237 699 887 766</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-gray-900 mb-1">{t.contact.email}</p>
                    <p className="text-gray-600 text-sm">info@camestate.cm</p>
                    <p className="text-gray-600 text-sm">support@camestate.cm</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-gray-900 mb-1">{t.contact.workingHours}</p>
                    <p className="text-gray-600 text-sm">{t.contact.mondayFriday}</p>
                    <p className="text-gray-600 text-sm">{t.contact.saturday}</p>
                    <p className="text-gray-600 text-sm">{t.contact.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-[#3B82F6] rounded-lg p-6 text-white">
              <h3 className="mb-4">{t.contact.needHelp}</h3>
              <p className="text-white/90 mb-4 text-sm">
                {t.contact.needHelpDesc}
              </p>
              <WhatsAppButton
                phoneNumber="+237678901234"
                message="Hello! I need assistance with a property inquiry."
                className="w-full bg-white text-[#3B82F6] hover:bg-gray-100"
              />
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h3 className="text-gray-900 mb-4">{t.contact.visitOffice}</h3>
              <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2 text-[#3B82F6]" />
                  <p className="text-sm">Bonapriso, Douala</p>
                  <p className="text-xs mt-1">{t.contact.mapComingSoon}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
