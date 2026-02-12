import { Target, Users, Award, Heart } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { Card, CardContent } from '../ui/card';

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'We help you set and achieve realistic fitness goals with personalized training plans.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Join a supportive community of like-minded individuals on their fitness journey.'
    },
    {
      icon: Award,
      title: 'Expert Guidance',
      description: 'Our certified trainers bring years of experience to help you succeed safely.'
    },
    {
      icon: Heart,
      title: 'Holistic Approach',
      description: 'We focus on overall wellness, combining fitness, nutrition, and mental health.'
    }
  ];

  return (
    <SectionShell id="about" title="About Energy Fitness" subtitle="Your Partner in Fitness Excellence">
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h3 className="text-2xl font-bold mb-4">
            Where <span className="gold-text">Passion</span> Meets Performance
          </h3>
          <p className="text-foreground/80 mb-4 leading-relaxed">
            Energy Fitness is more than just a gym – it's a lifestyle destination. Founded with the vision 
            of creating a premium fitness experience, we've built a space where members can push their 
            limits, achieve their goals, and become the best version of themselves.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Our state-of-the-art facility features cutting-edge equipment, spacious workout areas, 
            and a team of dedicated professionals committed to your success. Whether you're a beginner 
            or an experienced athlete, we provide the tools, knowledge, and motivation you need to excel.
          </p>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
            <img
              src="/assets/generated/energy-fitness-logo.dim_512x512.png"
              alt="Energy Fitness"
              className="h-48 w-48 opacity-80"
            />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, index) => (
          <Card key={index} className="bg-card border-border hover:border-primary/30 transition-all group">
            <CardContent className="p-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-bold mb-2 text-lg">{value.title}</h4>
              <p className="text-sm text-foreground/70 leading-relaxed">{value.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
