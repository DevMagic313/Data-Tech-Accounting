
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const plans = [
  {
    name: 'Silver',
    features: [
      'Purchase Invoices',
      'Fuel invoices',
      'Fuel Reconciliation',
      'EFT Draft Notice',
      'Credit cards Reconciliation'
    ]
  },
  {
    name: 'Gold',
    features: [
      'Purchase Invoices',
      'Fuel invoices',
      'Fuel Reconciliation',
      'EFT Draft Notice',
      'Credit cards Reconciliation',
      'Promotions',
      'Bank Entries',
      'Bank Reconciliation',
      'Price Grouping'
    ]
  }
];

export const PricingPlans = () => {
  console.log('PricingPlans rendering');
  const navigate = useNavigate();

  const handleContactSales = () => {
    navigate('/contact');
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-[hsl(var(--teal-blue-hsl))/10] to-[hsl(var(--electric-blue-hsl))/5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
            Choose Your <span className="text-[hsl(var(--hot-pink-hsl))]">Plan</span>
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            Select the perfect plan for your business needs. All plans include our core accounting features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className="border-2 hover:border-[hsl(var(--sunset-yellow-hsl))] transition-colors duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[hsl(var(--hot-pink-hsl))] to-[hsl(var(--electric-blue-hsl))]"></div>
              <CardHeader className="text-center pb-8 bg-gradient-to-br from-[hsl(var(--maroon-hsl))] via-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--sunset-yellow-hsl))]/10 via-[hsl(var(--hot-pink-hsl))]/5 to-transparent"></div>
                <CardTitle className="text-2xl font-bold text-white relative z-10">{plan.name}</CardTitle>
                <CardDescription className="text-white relative z-10">
                  Professional accounting services tailored for your business
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-[hsl(var(--maroon-hsl))]">Included Features:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <Check className="w-5 h-5 text-[hsl(var(--hot-pink-hsl))] mr-3 flex-shrink-0" />
                        <span className="text-[hsl(var(--teal-blue-hsl))]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  className="w-full bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white font-medium py-3 transition-all duration-300"
                  onClick={handleContactSales}
                >
                  Contact Sales Team
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white mb-6">
            Need a custom solution? We're here to help you find the perfect fit for your business.
          </p>
          <Button
            variant="outline"
            className="border-[hsl(var(--sunset-yellow-hsl))] text-[hsl(var(--sunset-yellow-hsl))] hover:bg-[hsl(var(--sunset-yellow-hsl))] hover:text-white transition-all duration-300 font-medium"
            onClick={handleContactSales}
          >
            Contact Sales Team
          </Button>
        </div>
      </div>
    </section>
  );
};
