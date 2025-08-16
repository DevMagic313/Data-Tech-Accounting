
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const FAQ = () => {
  console.log('FAQ rendering');
  
  const faqs = [
    {
      question: "Do you offer remote/online accounting services?",
      answer: "Yes! We work with clients across the globe using secure cloud platforms. Our remote services include full accounting, bookkeeping, and data management solutions."
    },
    {
      question: "Can I customize the services I need?",
      answer: "Absolutely. We offer flexible plans based on your specific requirements. Whether you need basic bookkeeping or comprehensive data analytics, we tailor our services to fit your business needs."
    },
    {
      question: "What cloud platforms do you work with?",
      answer: "We specialize in QuickBooks, Xero, Zoho, and other leading cloud-based accounting platforms. We can help you migrate to or optimize your existing cloud setup."
    },
    {
      question: "How do you ensure data security?",
      answer: "We use bank-level encryption and secure cloud platforms. All data transfers are encrypted, and we follow strict confidentiality protocols to protect your business information."
    },
    {
      question: "What is your response time for support?",
      answer: "We provide prompt support with most queries answered within 24 hours. For urgent matters, our priority support ensures faster response times."
    },
    {
      question: "Do you help with tax compliance?",
      answer: "Yes, we provide comprehensive tax preparation, planning, and compliance services. Our team stays updated with the latest tax regulations to ensure your business remains compliant."
    }
  ];
  
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Get answers to the most common questions about our services and processes.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
