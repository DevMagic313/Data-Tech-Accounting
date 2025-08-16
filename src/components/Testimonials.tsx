
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  console.log('Testimonials rendering');
  
  const testimonials = [
    {
      name: "Jibran Lakhani",
      role: "Gas Station Owner",
      content: "Their accounting services helped us reduce manual work by 70%. Highly recommended!",
      rating: 5
    },
    {
      name: "Akber Ali Verani",
      role: "Gas Station Owner",
      content: "Accurate, professional, and very responsive. Our financial system is finally organized!",
      rating: 5
    },
    {
      name: "Mike Meghani",
      role: "Gas Station Owner",
      content: "The data automation solutions saved us hours every week. Excellent service and support!",
      rating: 5
    }
  ];
  
  return (
    <section id="testimonials" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients 
            have to say about our services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-cyan-500 mb-4" />
                <p className="text-slate-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600">{testimonial.role}</p>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
