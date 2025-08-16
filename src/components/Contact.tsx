
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export const Contact = () => {
  console.log('Contact rendering');
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.target as HTMLFormElement);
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
        (event.target as HTMLFormElement).reset();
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

  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetInTouch = () => {
    navigate('/contact');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/10)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
            Get In Touch Today!
          </h2>
          <p className="text-lg text-white font-medium max-w-2xl mx-auto">
            Need help with accounting or data services? Contact us for a free consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input name="name" placeholder="Name" required />
                  <Input name="email" type="email" placeholder="Email" required />
                  <Input name="phone" type="tel" placeholder="Phone Number" />
                  <Textarea name="message" placeholder="Message - Tell us about your business and how we can help..." rows={4} required />
                  <Button type="submit" className="w-full bg-[hsl(var(--electric-blue-hsl))] hover:bg-[hsl(var(--teal-blue-hsl))] text-white transition-all duration-300" disabled={isSubmitting}>
                    <Send className="w-4 h-4 mr-2" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[hsl(var(--maroon-hsl))]">Email</h4>
                    <p className="text-black font-medium">Datatech311@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[hsl(var(--maroon-hsl))]">Phone</h4>
                    <p className="text-black font-medium">409-207-0445</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[hsl(var(--maroon-hsl))]">Location</h4>
                    <p className="text-black font-medium">Pakistan & Worldwide</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[hsl(var(--maroon-hsl))]">Business Hours</h4>
                    <p className="text-black font-medium">
                      Monday - Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[hsl(var(--teal-blue-hsl)/20)] to-[hsl(var(--electric-blue-hsl)/20)] p-8 rounded-2xl border border-[hsl(var(--sunset-yellow-hsl)/30)]">
              <h3 className="text-xl font-bold text-[hsl(var(--maroon-hsl))] mb-4">Ready to streamline your accounting and data systems?</h3>
              <p className="text-black font-medium mb-6 bg-white/70 p-2 rounded-md inline-block">Click below to schedule your free consultation.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="bg-[hsl(var(--electric-blue-hsl))] hover:bg-[hsl(var(--teal-blue-hsl))] text-white transition-all duration-300"
                  onClick={scrollToPricing}
                >
                  Book Now
                </Button>
                <Button
                  variant="outline"
                  className="border-[hsl(var(--sunset-yellow-hsl))] text-[hsl(var(--sunset-yellow-hsl))] hover:bg-[hsl(var(--sunset-yellow-hsl))] hover:text-white transition-all duration-300 font-medium"
                  onClick={handleGetInTouch}
                >
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
