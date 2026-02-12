import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '123 Fitness Street, Gym District, City 400001'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 98765 43210'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'info@energyfitness.com'
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Open 24/7 for Members'
    }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim() && !formData.phone.trim()) {
      newErrors.contact = 'Please provide either email or phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', message: '' });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <SectionShell 
      id="contact" 
      title="Get In Touch" 
      subtitle="Ready to Start Your Fitness Journey? Contact Us Today"
      className="bg-secondary/30"
    >
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Let's <span className="gold-text">Connect</span>
            </h3>
            <p className="text-foreground/70 leading-relaxed mb-8">
              Have questions about our membership, services, or facilities? We're here to help! 
              Reach out to us and our team will get back to you as soon as possible.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-1 text-sm text-foreground/60">{info.title}</h4>
                  <p className="text-foreground text-sm">{info.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <span className="text-primary">🎉</span>
                First Week Free!
              </h4>
              <p className="text-sm text-foreground/70">
                New members get their first week absolutely free. No commitment required – 
                come experience Energy Fitness for yourself!
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="bg-card border-border">
          <CardContent className="p-8">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="h-16 w-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4">
                  <Send className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-foreground/70">
                  Thank you for contacting Energy Fitness. We'll get back to you shortly!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your name"
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="your@email.com"
                      className={errors.email ? 'border-destructive' : ''}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {errors.contact && (
                  <p className="text-sm text-destructive -mt-4">{errors.contact}</p>
                )}

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your fitness goals or ask any questions..."
                    rows={5}
                    className={errors.message ? 'border-destructive' : ''}
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive mt-1">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gold-gradient text-primary-foreground font-semibold hover:shadow-gold-glow transition-all"
                >
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>

                <p className="text-xs text-center text-foreground/60">
                  * Required fields
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </SectionShell>
  );
}
