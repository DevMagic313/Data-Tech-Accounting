
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Innovations LLC",
      role: "CEO",
      content: "Data Tech & Accounting transformed how we handle our finances. Their analytics platform gave us insights we never had before, helping us increase profitability by 30%.",
      rating: 5,
      image: "/placeholder.svg"
    },
    {
      name: "Michael Chen",
      company: "Retail Solutions Inc",
      role: "CFO",
      content: "The bookkeeping accuracy and timeliness is exceptional. We've saved countless hours and can now focus on growing our business instead of managing paperwork.",
      rating: 5,
      image: "/placeholder.svg"
    },
    {
      name: "Emily Rodriguez",
      company: "Creative Agency Co",
      role: "Founder",
      content: "Their tax services saved us significant money. The team is knowledgeable, responsive, and always available when we need them. Highly recommended!",
      rating: 5,
      image: "/placeholder.svg"
    },
    {
      name: "David Thompson",
      company: "Manufacturing Pro",
      role: "Operations Manager",
      content: "The payroll management service is seamless. Our employees are always paid on time, and compliance is never a concern. Outstanding service!",
      rating: 5,
      image: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <main>
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
                Client <span className="text-primary">Testimonials</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Don't just take our word for it. Here's what our satisfied clients have to say 
                about their experience with Data Tech & Accounting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <article key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
                  <div className="flex items-center mb-4" role="img" aria-label={`${testimonial.rating} star rating`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  
                  <Quote className="w-8 h-8 text-primary mb-4" aria-hidden="true" />
                  
                  <blockquote className="text-slate-700 text-lg mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
              <span className="text-primary font-semibold text-lg" aria-hidden="true">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{testimonial.name}</h3>
                      <p className="text-slate-600">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-12 rounded-2xl">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Join Our Satisfied Clients</h2>
                <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                  Experience the same level of exceptional service and results. 
                  Let us help transform your business finances today.
                </p>
                <div className="flex justify-center space-x-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-slate-600">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-secondary">99.9%</div>
                    <div className="text-slate-600">Accuracy Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent">24/7</div>
                    <div className="text-slate-600">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Testimonials;
