
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FileText } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="bg-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-cyan-600" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
              Terms of <span className="text-cyan-500">Service</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Please read these terms carefully before using our services. 
              By using DataLedger, you agree to these terms.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <div className="prose prose-slate max-w-none">
              <p className="text-sm text-slate-500 mb-8">Last updated: January 1, 2024</p>
              
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Acceptance of Terms</h2>
              <p className="text-slate-600 mb-6">
                By accessing and using DataLedger's services, you accept and agree to be bound by 
                the terms and provision of this agreement. If you do not agree to abide by the 
                above, please do not use this service.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Service Description</h2>
              <p className="text-slate-600 mb-6">
                DataLedger provides professional accounting, bookkeeping, tax preparation, data analytics, 
                and payroll management services. We reserve the right to modify, suspend, or discontinue 
                any aspect of our services at any time.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">User Responsibilities</h2>
              <p className="text-slate-600 mb-4">As a user of our services, you agree to:</p>
              <ul className="list-disc list-inside text-slate-600 space-y-2 mb-6">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Use our services only for lawful purposes</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Pay all fees and charges in a timely manner</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Payment Terms</h2>
              <p className="text-slate-600 mb-6">
                Fees for our services are due and payable according to the payment schedule agreed upon. 
                Late payments may result in service suspension and additional fees. All fees are 
                non-refundable unless otherwise specified.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Confidentiality</h2>
              <p className="text-slate-600 mb-6">
                We maintain strict confidentiality regarding all client information and financial data. 
                We will not disclose your information to third parties without your consent, except 
                as required by law.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
              <p className="text-slate-600 mb-6">
                DataLedger's liability is limited to the amount of fees paid for our services. 
                We are not liable for any indirect, incidental, or consequential damages arising 
                from the use of our services.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Termination</h2>
              <p className="text-slate-600 mb-6">
                Either party may terminate the service agreement with 30 days written notice. 
                Upon termination, you remain responsible for all fees incurred up to the 
                termination date.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Information</h2>
              <p className="text-slate-600">
                For questions regarding these terms, please contact us at legal@dataledger.com 
                or call us at +1 (555) 123-4567.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default TermsOfService;
