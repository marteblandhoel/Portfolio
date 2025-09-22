import { ArrowLeft, Code, Zap, Shield, Smartphone, ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface ProjectWebPageProps {
  onPageChange: (page: string) => void;
}

export function ProjectWebPage({ onPageChange }: ProjectWebPageProps) {
  const projectOverview = {
    title: "Real-time Analytics Dashboard",
    client: "DataInsights Pro",
    duration: "3 months",
    role: "Full Stack Developer",
    team: "2 Frontend, 1 Backend, 1 DevOps",
    challenge: "Building a high-performance dashboard to visualize real-time data for 100,000+ concurrent users",
    solution: "Modern React application with real-time WebSocket connections and optimized performance"
  };

  const features = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Real-time Updates",
      description: "Live data streaming with WebSocket connections"
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: "Responsive Design",
      description: "Optimized experience across all devices"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Secure Authentication",
      description: "JWT-based auth with role-based permissions"
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Clean Architecture",
      description: "Modular, maintainable, and scalable codebase"
    }
  ];

  const techStack = {
    "Frontend": ["React 18", "TypeScript", "Tailwind CSS", "Recharts", "Zustand"],
    "Backend": ["Node.js", "Express", "Socket.io", "PostgreSQL", "Redis"],
    "DevOps": ["Docker", "AWS", "CloudFormation", "GitHub Actions", "Nginx"],
    "Tools": ["Vite", "ESLint", "Prettier", "Jest", "Playwright"]
  };

  const metrics = [
    { label: "Performance Score", value: "98/100", description: "Lighthouse performance audit" },
    { label: "Load Time", value: "< 2s", description: "First contentful paint" },
    { label: "Concurrent Users", value: "100k+", description: "Simultaneous active users" },
    { label: "Uptime", value: "99.9%", description: "Service availability" }
  ];

  const codeSnippet = `// Real-time data hook with optimistic updates
export function useRealTimeData() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    const socket = io(process.env.REACT_APP_WS_URL);
    
    socket.on('data_update', (newData) => {
      setData(prev => updateWithOptimization(prev, newData));
    });

    socket.on('connect', () => setStatus('connected'));
    socket.on('disconnect', () => setStatus('disconnected'));

    return () => socket.disconnect();
  }, []);

  return { data, status };
}`;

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
              <Badge className="bg-primary text-primary-foreground" style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}>Web Development</Badge>
              <Badge variant="outline">Full Stack</Badge>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {projectOverview.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-6">
              {projectOverview.challenge}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-6">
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

            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-2 w-4 h-4" />
                Live Demo
              </Button>
              <Button variant="outline" size="sm">
                <Github className="mr-2 w-4 h-4" />
                View Code
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Project Screenshots */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="p-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Application Screenshots</h3>
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/40 rounded-lg mb-4 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/80 text-lg">Dashboard Overview</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {['Analytics View', 'Settings Panel', 'Mobile View'].map((title, index) => (
                <div key={index} className="aspect-video bg-gradient-to-br from-secondary/40 to-accent/20 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-muted-foreground text-sm">{title}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Features */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Key Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="text-primary mt-1" style={{color: 'rgb(61, 90, 43)'}}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technical Implementation */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Technical Implementation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {Object.entries(techStack).map(([category, technologies]) => (
                <div key={category}>
                  <h4 className="font-semibold text-foreground mb-3">{category}</h4>
                  <div className="space-y-2">
                    {technologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs mr-1 mb-1">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-muted/30 rounded-lg p-4 overflow-x-auto">
              <h4 className="font-semibold text-foreground mb-2">Code Sample</h4>
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Performance & Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1" style={{color: 'rgb(61, 90, 43)'}}>
                    {metric.value}
                  </div>
                  <div className="font-medium text-foreground mb-1">
                    {metric.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {metric.description}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Challenges & Solutions */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Technical Challenges & Solutions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Real-time Data Performance</h4>
                <p className="text-muted-foreground mb-2">
                  <strong>Challenge:</strong> Handling 100k+ concurrent WebSocket connections without performance degradation.
                </p>
                <p className="text-muted-foreground">
                  <strong>Solution:</strong> Implemented Redis for session management, optimized data structures, and used React.memo for component optimization.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Scalable Architecture</h4>
                <p className="text-muted-foreground mb-2">
                  <strong>Challenge:</strong> Building a system that can scale with growing user base and data volume.
                </p>
                <p className="text-muted-foreground">
                  <strong>Solution:</strong> Microservices architecture with containerization, load balancing, and auto-scaling on AWS.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Need a High-Performance Web Application?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              This project showcases my expertise in building scalable, performant web applications. 
              Let's discuss how I can help bring your technical vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onPageChange('contact')}
                className="bg-primary hover:bg-primary/90"
                style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}
              >
                Discuss Your Project
              </Button>
              <Button 
                variant="outline"
                onClick={() => onPageChange('gallery')}
              >
                View More Projects
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}