import { ArrowRight, Palette, Code, Camera, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const specializations = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: "UX Design",
      description: "User-centered design solutions that create meaningful experiences"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Web Development",
      description: "Modern, responsive websites and web applications"
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Digital Media",
      description: "Creative visual content and multimedia productions"
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Business / Brand Management",
      description: "Strategic brand development and business growth solutions"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <span className="font-serif text-6xl md:text-8xl text-primary logo-green tracking-tight block mb-4" style={{color: 'rgb(61, 90, 43)'}}>
              MB
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-none tracking-tight">
              Creative Portfolio
            </h1>
          </div>
          
          <p className="lead text-muted-foreground mb-12 max-w-2xl mx-auto">
            Designing and building digital experiences that connect, inspire, and drive results through thoughtful craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              onClick={() => onPageChange('gallery')}
              size="lg"
              className="bg-primary hover:bg-primary/90 btn-primary"
              style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}
            >
              View My Work
            </Button>
            <Button 
              onClick={() => onPageChange('contact')}
              variant="outline" 
              size="lg"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-foreground mb-6">
              What I Do
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Specializing in four key areas that drive digital innovation and business growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializations.map((spec, index) => (
              <Card key={index} className="group hover:shadow-sm transition-all duration-200 border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="text-primary icon-primary mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300" style={{color: 'rgb(61, 90, 43)'}}>
                    {spec.icon}
                  </div>
                  <h4 className="mb-3 text-foreground">
                    {spec.title}
                  </h4>
                  <p className="text-muted-foreground">
                    {spec.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-foreground mb-6">
              Featured Projects
            </h2>
            <p className="text-muted-foreground">
              A glimpse into some of my recent work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="group overflow-hidden hover:shadow-sm transition-all duration-200 border-border bg-card">
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <div className="absolute bottom-4 left-4">
                    <span className="font-serif text-sm text-primary logo-green" style={{color: 'rgb(61, 90, 43)'}}>
                      MB
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="mb-3 text-foreground">
                    Project {item}
                  </h4>
                  <p className="text-muted-foreground mb-6">
                    A brief description of this amazing project and its impact on the user experience and business goals.
                  </p>
                  <button
                    onClick={() => onPageChange('gallery')}
                    className="small text-primary link-primary hover:text-primary/70 transition-colors duration-200"
                    style={{color: 'rgb(61, 90, 43)'}}
                  >
                    Learn More →
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onPageChange('gallery')}
              className="small text-primary link-primary hover:text-primary/70 transition-colors duration-200"
              style={{color: 'rgb(61, 90, 43)'}}
            >
              View All Projects →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}