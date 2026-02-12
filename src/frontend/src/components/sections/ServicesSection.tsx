import { Dumbbell, Heart, Users, Zap, Clock, Trophy } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function ServicesSection() {
  const services = [
    {
      icon: Dumbbell,
      title: 'Strength Training',
      description: 'Build muscle and increase strength with our comprehensive weight training programs and top-tier equipment.',
      features: ['Free Weights', 'Resistance Machines', 'Olympic Lifting']
    },
    {
      icon: Heart,
      title: 'Cardio Workouts',
      description: 'Improve cardiovascular health and endurance with our variety of cardio equipment and classes.',
      features: ['Treadmills', 'Ellipticals', 'Rowing Machines']
    },
    {
      icon: Users,
      title: 'Personal Training',
      description: 'Get one-on-one attention from certified trainers who create customized workout plans for your goals.',
      features: ['Custom Plans', 'Progress Tracking', 'Nutrition Advice']
    },
    {
      icon: Zap,
      title: 'HIIT Classes',
      description: 'High-intensity interval training sessions designed to maximize calorie burn and boost metabolism.',
      features: ['Group Sessions', 'Varied Workouts', 'All Fitness Levels']
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Work out on your schedule with round-the-clock gym access for ultimate flexibility.',
      features: ['Secure Entry', 'Always Open', 'Flexible Schedule']
    },
    {
      icon: Trophy,
      title: 'Fitness Challenges',
      description: 'Stay motivated with regular fitness challenges, competitions, and achievement programs.',
      features: ['Monthly Challenges', 'Prizes & Rewards', 'Community Events']
    }
  ];

  return (
    <SectionShell 
      id="services" 
      title="Our Services" 
      subtitle="Everything You Need to Achieve Your Fitness Goals"
      className="bg-secondary/30"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Card 
            key={index} 
            className="bg-card border-border hover:border-primary/30 transition-all hover:shadow-gold-glow group"
          >
            <CardHeader>
              <div className="h-14 w-14 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:shadow-gold-glow transition-all">
                <service.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/70 mb-4 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-foreground/60">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
