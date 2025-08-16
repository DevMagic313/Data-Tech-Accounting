
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, ArrowRight } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: "What services does Data Tech & Accounting offer?",
      answer: "We offer comprehensive financial services including bookkeeping, tax preparation and planning, data analytics, and payroll management. Our services are designed to help businesses of all sizes manage their finances more effectively."
    },
    {
      question: "How much do your services cost?",
      answer: "We offer three main pricing tiers: Starter ($99/month), Professional ($299/month), and Enterprise ($599/month). Each plan includes different levels of service and support. Contact us for a customized quote based on your specific needs."
    },
    {
      question: "Do you work with businesses of all sizes?",
      answer: "Yes! We work with small startups, growing businesses, and large enterprises. Our scalable solutions are designed to grow with your business and adapt to your changing needs."
    },
    {
      question: "How secure is my financial data?",
      answer: "We take data security very seriously. We use bank-level encryption, secure cloud storage, and follow all industry best practices. Our systems are regularly audited and we maintain strict confidentiality agreements."
    },
    {
      question: "How quickly can you get started with my account?",
      answer: "We can typically get started within 24-48 hours of signing up. Our onboarding process is streamlined to get you up and running quickly while ensuring all your requirements are met."
    },
    {
      question: "Do you provide support for tax audits?",
      answer: "Yes, our Professional and Enterprise plans include IRS representation and audit support. Our certified tax professionals will represent you and guide you through the entire audit process."
    },
    {
      question: "Can I access my financial data anytime?",
      answer: "Absolutely! We provide 24/7 access to your financial data through our secure online portal. You can view reports, track performance, and access your information whenever you need it."
    },
    {
      question: "What makes Data Tech & Accounting different from other accounting firms?",
      answer: "We combine traditional accounting expertise with advanced data analytics and modern technology. This unique approach provides you with not just accurate bookkeeping, but also actionable insights to help grow your business."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <main>
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <div className="bg-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="w-10 h-10 text-cyan-600" aria-hidden="true" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
                Frequently Asked <span className="text-cyan-500">Questions</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Find answers to the most common questions about our services, pricing, and processes. 
                Can't find what you're looking for? Contact us directly.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-slate-200 rounded-lg px-6">
                    <AccordionTrigger className="text-left text-lg font-semibold text-slate-900 hover:text-cyan-600">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 text-base leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-12 rounded-2xl">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Still Have Questions?</h2>
                <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                  Our team is here to help! Contact us directly and we'll provide personalized answers 
                  to your specific questions about our services.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    Contact Our Team
                    <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default FAQ;
