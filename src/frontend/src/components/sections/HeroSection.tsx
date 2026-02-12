import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '../ui/button';

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/energy-fitness-hero-bg.dim_1920x1080.png"
          alt="Energy Fitness Gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="section-container relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Logo Badge */}
          <div className="flex items-center gap-3 mb-6 animate-fade-in">
            <img
              src="/assets/generated/energy-fitness-logo.dim_512x512.png"
              alt="Energy Fitness"
              className="h-16 w-16"
            />
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Premium Fitness Experience</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="heading-xl mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Transform Your Body,{' '}
            <span className="gold-text">Elevate Your Life</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-foreground/80 mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Welcome to Energy Fitness – where dedication meets excellence. 
            Join our community and unlock your full potential with state-of-the-art equipment 
            and expert guidance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button
              size="lg"
              onClick={() => scrollToSection('pricing')}
              className="gold-gradient text-primary-foreground font-semibold text-lg px-8 hover:shadow-gold-glow-lg transition-all group"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('about')}
              className="border-primary/30 text-foreground hover:bg-primary/10 text-lg px-8"
            >
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gold-text mb-1">500+</div>
              <div className="text-sm text-foreground/60">Active Members</div>
            </div>
            <div className="text-center border-x border-border">
              <div className="text-3xl md:text-4xl font-bold gold-text mb-1">10+</div>
              <div className="text-sm text-foreground/60">Expert Trainers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gold-text mb-1">24/7</div>
              <div className="text-sm text-foreground/60">Access Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
