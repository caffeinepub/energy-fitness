import { Check, ArrowRight } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';

export function PricingSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    'Access to all gym equipment',
    'Free fitness assessment',
    'Locker room facilities',
    'Group fitness classes',
    'Personal training discounts',
    'Nutrition consultation',
    'Member-only events',
    '24/7 gym access'
  ];

  return (
    <SectionShell 
      id="pricing" 
      title="Membership Pricing" 
      subtitle="Affordable Excellence for Everyone"
    >
      <div className="max-w-2xl mx-auto">
        <Card className="bg-card border-2 border-primary/30 shadow-gold-glow relative overflow-hidden">
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-32 h-32 gold-gradient opacity-10 rounded-bl-full" />
          
          <CardHeader className="text-center pb-8 relative">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-4">
              Most Popular
            </div>
            <CardTitle className="text-3xl mb-2">Monthly Membership</CardTitle>
            <CardDescription className="text-base">
              Full access to all facilities and services
            </CardDescription>
            <div className="mt-6">
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl font-bold gold-text">Rs. 1500</span>
                <span className="text-foreground/60">/month</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded-full gold-gradient flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                  <span className="text-sm text-foreground/80">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="w-full gold-gradient text-primary-foreground font-semibold text-lg hover:shadow-gold-glow-lg transition-all group"
              >
                Join Energy Fitness Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-center text-sm text-foreground/60 mt-4">
                No long-term contracts • Cancel anytime • First week free trial
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-foreground/70">
            Questions about membership?{' '}
            <button
              onClick={scrollToContact}
              className="text-primary hover:underline font-semibold"
            >
              Contact us
            </button>
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
