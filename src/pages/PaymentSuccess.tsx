
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home, ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get('plan') || 'your selected';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-cyan-50 flex items-center justify-center py-20">
        <div className="text-center px-6 max-w-2xl mx-auto">
          <div className="mb-8">
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Payment Successful!</h1>
            <p className="text-xl text-slate-600 mb-8">
              Thank you for choosing DataLedger {plan} plan. Your payment has been processed successfully.
            </p>
            
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">What happens next?</h3>
              <ul className="text-left space-y-2 text-slate-600">
                <li>• You'll receive a confirmation email within 5 minutes</li>
                <li>• Our team will contact you within 24 hours to set up your account</li>
                <li>• We'll schedule an onboarding call to get you started</li>
                <li>• Access to your dedicated dashboard will be provided</li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4">
                <Home className="w-5 h-5 mr-2" />
                Go Home
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PaymentSuccess;
