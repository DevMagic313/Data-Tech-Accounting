
import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    formData.append("access_key", "f7bad4f3-8b8e-4632-9581-51304c127f71");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        console.log("Success", res);
        toast({
          title: "Message Sent!",
          description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-20 bg-gradient-to-br from-purple-100 via-indigo-50 to-blue-100 animate-gradient-x">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 animate-fade-in-up flex items-center justify-center gap-3">
              <Mail className="w-8 h-8 sm:w-10 sm:h-10 text-purple-500 animate-pulse" />
              <span>Contact <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">Data tech & Accounting</span></span>
            </h1>
            <p className="text-xl text-slate-700 font-medium max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              Ready to transform your business finances? Get in touch with our team of experts. 
              We're here to answer your questions and help you get started.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 animate-fade-in-up animation-delay-300">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-indigo-200 hover:shadow-xl transition-all duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2"><Send className="w-5 h-5 text-purple-500" /> Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[hsl(var(--teal-blue-hsl))] mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[hsl(var(--teal-blue-hsl))] mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[hsl(var(--teal-blue-hsl))] mb-2">
                      Company Name
                    </label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[hsl(var(--teal-blue-hsl))] mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-[hsl(var(--teal-blue-hsl))] mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-3 py-2 border border-[hsl(var(--teal-blue-hsl)/30)] rounded-md focus:outline-none focus:ring-2 focus:ring-[hsl(var(--electric-blue-hsl))]"
                  >
                    <option value="">Select a service</option>
                    <option value="bookkeeping">Bookkeeping</option>
                    <option value="web-development">Web Development</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="erp-solutions">ERP Solutions</option>
                    <option value="all">All Services</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[hsl(var(--teal-blue-hsl))] mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full"
                    placeholder="Tell us about your business and how we can help..."
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4 animate-pulse" />
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-8 rounded-2xl border border-[hsl(var(--sunset-yellow-hsl)/30)]">
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-[hsl(var(--sunset-yellow-hsl))] mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Email Us</h3>
                      <p className="text-white font-medium">Datatech311@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-[hsl(var(--sunset-yellow-hsl))] mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Call Us</h3>
                      <p className="text-white font-medium">409-207-0445</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-[hsl(var(--sunset-yellow-hsl))] mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Visit Us</h3>
                      <p className="text-white font-medium">1861 HWY 211 N. E.</p>
                      <p className="text-white font-medium">WINDER GA 30680</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-[hsl(var(--sunset-yellow-hsl))] mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Business Hours</h3>
                      <p className="text-white font-medium">Mon - Fri: 10:00 AM - 2:00 PM</p>
                      <p className="text-white font-medium">Sat - Sun: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--teal-blue-hsl)/30)]">
                <h3 className="text-xl font-bold text-[hsl(var(--maroon-hsl))] mb-4">Why Choose Data tech & Accounting?</h3>
                <ul className="space-y-3 text-[hsl(var(--teal-blue-hsl))] font-medium">
                  <li>• Certified accounting professionals</li>
                  <li>• Advanced data analytics platform</li>
                  <li>• 24/7 customer support</li>
                  <li>• Competitive pricing plans</li>
                  <li>• 99.9% accuracy guarantee</li>
                  <li>• Secure, cloud-based solutions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Contact;
