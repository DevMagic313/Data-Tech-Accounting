
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, CreditCard } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const PaymentSection = () => {
  console.log('PaymentSection rendering');
  const { toast } = useToast();
  
  const plans = [
    {
      name: "Starter",
      price: "$99",
      amount: 99,
      period: "/month",
      description: "Perfect for small businesses just getting started",
      features: [
        "Basic bookkeeping",
        "Monthly financial reports",
        "Email support",
        "Up to 50 transactions"
      ]
    },
    {
      name: "Professional",
      price: "$299",
      amount: 299,
      period: "/month",
      description: "Ideal for growing businesses with complex needs",
      features: [
        "Full bookkeeping service",
        "Tax preparation included",
        "Weekly reports",
        "Unlimited transactions",
        "Phone support",
        "Basic analytics"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$599",
      amount: 599,
      period: "/month",
      description: "Comprehensive solution for large organizations",
      features: [
        "Everything in Professional",
        "Advanced analytics",
        "Dedicated account manager",
        "Custom reporting",
        "Priority support",
        "Payroll management"
      ]
    }
  ];

  const handlePayment = async (planName: string, amount: number) => {
    try {
      console.log('Starting payment process for:', planName, amount);
      
      // Check if Supabase is configured
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (!supabaseUrl || !supabaseKey) {
        toast({
          title: "Payment Setup Required",
          description: "Payment processing is not configured yet. Please contact us directly to subscribe.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Processing Payment",
        description: `Creating checkout session for ${planName} plan...`,
      });

      // Dynamic import to avoid breaking the page when Supabase isn't configured
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(supabaseUrl, supabaseKey);

      // Call the Supabase edge function to create Stripe checkout session
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: { planName, amount }
      });

      if (error) {
        console.error('Supabase function error:', error);
        throw new Error(error.message || 'Failed to create checkout session');
      }

      if (data?.url) {
        console.log('Opening Stripe checkout in new tab:', data.url);
        // Open Stripe checkout in a new tab
        window.open(data.url, '_blank');
        
        toast({
          title: "Redirecting to Payment",
          description: "Opening Stripe checkout in a new tab...",
        });
      } else {
        throw new Error('No checkout URL received');
      }
      
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: error instanceof Error ? error.message : "There was an issue processing your payment. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Choose Your Plan
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Select the perfect plan for your business. All plans include our core features 
            with varying levels of support and advanced capabilities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-cyan-500 shadow-lg scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-cyan-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-600">{plan.period}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.popular ? 'bg-cyan-500 hover:bg-cyan-600' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => handlePayment(plan.name, plan.amount)}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
