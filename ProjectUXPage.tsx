import { ArrowLeft, Users, Target, Lightbulb, CheckCircle, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface ProjectUXPageProps {
  onPageChange: (page: string) => void;
}

export function ProjectUXPage({ onPageChange }: ProjectUXPageProps) {
  const projectOverview = {
    title: "E-commerce Platform UX Redesign",
    client: "RetailFlow Inc.",
    duration: "4 months",
    role: "Lead UX Designer",
    team: "1 PM, 2 Developers, 1 UX Researcher",
    problem: "Declining conversion rates and high cart abandonment on existing e-commerce platform",
    solution: "Complete UX redesign focusing on streamlined checkout process and improved product discovery"
  };

  const processSteps = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Research & Discovery",
      description: "User interviews, analytics review, competitor analysis",
      deliverables: ["User personas", "Journey maps", "Research findings report"]
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Problem Definition",
      description: "Synthesized research into actionable design problems",
      deliverables: ["Problem statements", "Opportunity areas", "Success metrics"]
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Ideation & Concepts",
      description: "Brainstorming sessions and initial concept development",
      deliverables: ["Concept sketches", "User flows", "Information architecture"]
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Design & Testing",
      description: "High-fidelity designs and usability testing",
      deliverables: ["Wireframes", "Prototypes", "Design system", "Test results"]
    }
  ];

  const results = [
    { metric: "Conversion Rate", improvement: "+45%", description: "Increased from 2.1% to 3.0%" },
    { metric: "Cart Abandonment", improvement: "-32%", description: "Reduced from 69% to 47%" },
    { metric: "Time to Purchase", improvement: "-28%", description: "Average decreased by 3.2 minutes" },
    { metric: "User Satisfaction", improvement: "+65%", description: "NPS score improved from 32 to 53" }
  ];

  const tools = ["Figma", "Miro", "UserTesting", "Hotjar", "Principle", "Notion"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => onPageChange('gallery')}
          className="mb-8 text-muted-foreground hover:text-primary"
          style={{'--hover-color': 'rgb(61, 90, 43)'} as React.CSSProperties}
        >
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Gallery
        </Button>

        {/* Hero Section */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-primary text-primary-foreground" style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}>UX Design</Badge>
              <Badge variant="outline">Case Study</Badge>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {projectOverview.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-6">
              {projectOverview.problem}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Client:</span>
                <p className="text-foreground font-medium">{projectOverview.client}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <p className="text-foreground font-medium">{projectOverview.duration}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Role:</span>
                <p className="text-foreground font-medium">{projectOverview.role}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Team:</span>
                <p className="text-foreground font-medium">{projectOverview.team}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Images */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="p-8">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/40 rounded-lg mb-4 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/80 text-lg">Main Project Visual</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="aspect-video bg-gradient-to-br from-secondary/40 to-accent/20 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-muted-foreground">Before</p>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-muted-foreground">After</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Problem & Solution */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-white/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">The Challenge</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {projectOverview.problem}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• High cart abandonment rate (69%)</li>
                <li>• Confusing checkout process</li>
                <li>• Poor mobile experience</li>
                <li>• Declining user satisfaction scores</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/60 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">The Solution</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {projectOverview.solution}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Streamlined 3-step checkout</li>
                <li>• Enhanced product discovery</li>
                <li>• Mobile-first responsive design</li>
                <li>• Improved accessibility features</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Design Process */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Design Process</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="text-primary mt-1" style={{color: 'rgb(61, 90, 43)'}}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                    <p className="text-muted-foreground mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.deliverables.map((deliverable, delIndex) => (
                        <Badge key={delIndex} variant="outline" className="text-xs">
                          {deliverable}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Results & Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {results.map((result, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1" style={{color: 'rgb(61, 90, 43)'}}>
                    {result.improvement}
                  </div>
                  <div className="font-medium text-foreground mb-1">
                    {result.metric}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {result.description}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tools & Technologies */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Tools & Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool, index) => (
                <Badge key={index} variant="secondary">
                  {tool}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps / CTA */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Interested in Similar Results?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              This project demonstrates my approach to user-centered design and measurable business impact. 
              Let's discuss how I can help improve your product's user experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onPageChange('contact')}
                className="bg-primary hover:bg-primary/90"
                style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}
              >
                Start a Project
              </Button>
              <Button 
                variant="outline"
                onClick={() => onPageChange('gallery')}
              >
                View More Work
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}