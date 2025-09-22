import { useState } from 'react';
import { ArrowRight, Filter, Palette, Code, Camera, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface GalleryPageProps {
  onPageChange: (page: string) => void;
}

export function GalleryPage({ onPageChange }: GalleryPageProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects', icon: <Filter className="w-4 h-4" /> },
    { id: 'ux', label: 'UX Design', icon: <Palette className="w-4 h-4" /> },
    { id: 'web', label: 'Web Dev', icon: <Code className="w-4 h-4" /> },
    { id: 'media', label: 'Digital Media', icon: <Camera className="w-4 h-4" /> },
    { id: 'business', label: 'Entrepreneurship', icon: <Lightbulb className="w-4 h-4" /> }
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce UX Redesign",
      category: "ux",
      description: "Complete redesign of an e-commerce platform focusing on user journey optimization",
      tags: ["UX Research", "Wireframing", "Prototyping"],
      featured: true
    },
    {
      id: 2,
      title: "React Dashboard App",
      category: "web",
      description: "Modern dashboard application built with React and TypeScript",
      tags: ["React", "TypeScript", "API Integration"],
      featured: true
    },
    {
      id: 3,
      title: "Brand Identity System",
      category: "media",
      description: "Complete brand identity and visual design system for a sustainable startup",
      tags: ["Branding", "Logo Design", "Style Guide"],
      featured: false
    },
    {
      id: 4,
      title: "SaaS Product Launch",
      category: "business",
      description: "Strategic planning and execution of a B2B SaaS product launch",
      tags: ["Strategy", "Product Management", "Go-to-Market"],
      featured: true
    },
    {
      id: 5,
      title: "Mobile App Interface",
      category: "ux",
      description: "User interface design for a fitness tracking mobile application",
      tags: ["Mobile Design", "User Testing", "Interaction Design"],
      featured: false
    },
    {
      id: 6,
      title: "Portfolio Website",
      category: "web",
      description: "Custom portfolio website with modern animations and responsive design",
      tags: ["Frontend", "Animation", "Responsive"],
      featured: false
    },
    {
      id: 7,
      title: "Video Production Series",
      category: "media",
      description: "Educational video series for online learning platform",
      tags: ["Video Production", "Motion Graphics", "Storytelling"],
      featured: false
    },
    {
      id: 8,
      title: "Startup Consulting",
      category: "business",
      description: "Business strategy and digital transformation consulting for tech startup",
      tags: ["Consulting", "Digital Strategy", "Growth"],
      featured: false
    }
  ];

  const filteredProjects = selectedFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedFilter);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Project Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my diverse portfolio spanning UX design, web development, digital media, and entrepreneurship
          </p>
        </div>

        {/* Featured Projects */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-foreground mb-8">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 bg-white/60 backdrop-blur-sm">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/40 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground" style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}>
                    Featured
                  </Badge>
                  <div className="absolute bottom-4 right-4">
                    {filters.find(f => f.id === project.category)?.icon}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onPageChange(`project-${project.category}`)}
                    className="text-primary hover:text-primary/80"
                    style={{color: 'rgb(61, 90, 43)'}}
                  >
                    View Details
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={selectedFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter(filter.id)}
              className={selectedFilter === filter.id ? "bg-primary text-primary-foreground" : ""}
              style={selectedFilter === filter.id ? {backgroundColor: 'rgb(61, 90, 43)', color: 'white'} : {}}
            >
              {filter.icon}
              <span className="ml-2">{filter.label}</span>
            </Button>
          ))}
        </div>

        {/* All Projects Grid */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-8">
            {selectedFilter === 'all' ? 'All Projects' : `${filters.find(f => f.id === selectedFilter)?.label} Projects`}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-white/60 backdrop-blur-sm">
                <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/30 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  <div className="absolute top-3 right-3 text-primary" style={{color: 'rgb(61, 90, 43)'}}>
                    {filters.find(f => f.id === project.category)?.icon}
                  </div>
                  {project.featured && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs" style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}>
                      Featured
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 text-sm text-foreground line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.tags.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs px-2 py-0">
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs px-2 py-0">
                        +{project.tags.length - 2}
                      </Badge>
                    )}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onPageChange(`project-${project.category}`)}
                    className="text-primary hover:text-primary/80 text-xs h-8"
                    style={{color: 'rgb(61, 90, 43)'}}
                  >
                    View Project
                    <ArrowRight className="ml-1 w-3 h-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Interested in Working Together?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always looking for new challenges and exciting projects. Let's discuss how we can bring your ideas to life.
          </p>
          <Button 
            onClick={() => onPageChange('contact')}
            size="lg"
            className="bg-primary hover:bg-primary/90"
            style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}
          >
            Start a Project
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}