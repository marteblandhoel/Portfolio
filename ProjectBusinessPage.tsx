import React from 'react';
import { ArrowLeft, TrendingUp, Target, Users, DollarSign, Award, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface ProjectBusinessPageProps {
  onPageChange: (page: string) => void;
}

export function ProjectBusinessPage({ onPageChange }: ProjectBusinessPageProps) {
  const projectOverview = {
    title: "HealthTech Startup Launch",
    company: "VitalCare Solutions",
    duration: "6 months",
    role: "Co-founder & Chief Strategy Officer",
    stage: "Seed to Series A",
    challenge: "Launching a B2B health monitoring platform in a competitive market",
    outcome: "Successfully raised $2.5M Series A and acquired 50+ enterprise clients"
  };

  const keyMetrics = [
    { label: "Funding Raised", value: "$2.5M", description: "Series A round completed" },
    { label: "Enterprise Clients", value: "50+", description: "Healthcare organizations onboarded" },
    { label: "Revenue Growth", value: "450%", description: "Year-over-year increase" },
    { label: "Market Validation", value: "85%", description: "Customer satisfaction score" }
  ];

  const initiatives = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Market Research & Strategy",
      description: "Conducted comprehensive market analysis and defined go-to-market strategy",
      outcomes: [
        "Identified $50B total addressable market",
        "Defined target customer segments",
        "Competitive positioning framework",
        "Pricing strategy optimization"
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Product Development Leadership",
      description: "Led cross-functional teams to develop MVP and scale the platform",
      outcomes: [
        "Launched MVP in 4 months",
        "Achieved product-market fit",
        "Built scalable tech infrastructure",
        "Established quality assurance processes"
      ]
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Business Development",
      description: "Established partnerships and built sales pipeline",
      outcomes: [
        "Secured 3 strategic partnerships",
        "Built enterprise sales process",
        "Developed channel partner network",
        "Created customer success program"
      ]
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Fundraising & Investment",
      description: "Led fundraising efforts and investor relations",
      outcomes: [
        "Prepared investor pitch deck",
        "Negotiated term sheets",
        "Managed due diligence process",
        "Secured board of advisors"
      ]
    }
  ];

  const timeline = [
    {
      phase: "Ideation & Validation",
      period: "Month 1-2",
      activities: "Market research, customer interviews, MVP planning"
    },
    {
      phase: "Product Development",
      period: "Month 3-4",
      activities: "MVP development, beta testing, user feedback integration"
    },
    {
      phase: "Go-to-Market",
      period: "Month 5-6",
      activities: "Sales strategy, marketing launch, customer acquisition"
    },
    {
      phase: "Scale & Growth",
      period: "Month 7-12",
      activities: "Series A fundraising, team expansion, market expansion"
    }
  ];

  const technologies = [
    "React", "Node.js", "PostgreSQL", "AWS", "Docker", 
    "Stripe", "Twilio", "Amplitude", "HubSpot", "Slack"
  ];

  const achievements = [
    "Featured in TechCrunch Startup Spotlight",
    "Winner - Best HealthTech Innovation Award 2023",
    "Selected for Y Combinator Alumni Network",
    "Recognized as Top 10 Startups to Watch"
  ];

  const lessonsLearned = [
    {
      lesson: "Customer-Centric Development",
      insight: "Regular customer feedback loops were crucial for product-market fit"
    },
    {
      lesson: "Iterative Approach",
      insight: "Quick iterations and MVP testing saved months of development time"
    },
    {
      lesson: "Strategic Partnerships",
      insight: "Early partnerships provided credibility and accelerated growth"
    },
    {
      lesson: "Data-Driven Decisions",
      insight: "Analytics-informed strategy led to 40% higher conversion rates"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => onPageChange('gallery')}
          className="mb-8 text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Gallery
        </Button>

        {/* Hero Section */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-primary text-primary-foreground">Entrepreneurship</Badge>
              <Badge variant="outline">Co-founder</Badge>
              <Badge variant="outline">Strategy</Badge>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {projectOverview.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-6">
              {projectOverview.challenge}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-6">
              <div>
                <span className="text-muted-foreground">Company:</span>
                <p className="text-foreground font-medium">{projectOverview.company}</p>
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
                <span className="text-muted-foreground">Stage:</span>
                <p className="text-foreground font-medium">{projectOverview.stage}</p>
              </div>
            </div>

            <div className="p-4 bg-primary/10 rounded-lg">
              <p className="text-primary font-medium">
                <TrendingUp className="inline w-4 h-4 mr-2" />
                {projectOverview.outcome}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Business Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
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

        {/* Key Initiatives */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Strategic Initiatives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {initiatives.map((initiative, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="text-primary mt-1">
                    {initiative.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-2">{initiative.title}</h4>
                    <p className="text-muted-foreground mb-4">{initiative.description}</p>
                    <div className="grid md:grid-cols-2 gap-2">
                      {initiative.outcomes.map((outcome, outcomeIndex) => (
                        <div key={outcomeIndex} className="flex items-start text-sm text-muted-foreground">
                          <span className="text-primary mr-2 mt-1">•</span>
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Project Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {timeline.map((phase, index) => (
                <div key={index} className="relative">
                  {index < timeline.length - 1 && (
                    <div className="absolute left-0 top-8 w-px h-full bg-border" />
                  )}
                  <div className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-foreground">{phase.phase}</h4>
                        <Badge variant="secondary" className="text-xs">{phase.period}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{phase.activities}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technology Stack */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Technology & Tools</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <Badge key={index} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements & Recognition */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-foreground">
              <Award className="w-5 h-5 text-primary mr-2" />
              Achievements & Recognition
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start text-sm text-muted-foreground">
                  <span className="text-primary mr-3 mt-1">▪</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Lessons Learned */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-foreground">
              <Lightbulb className="w-5 h-5 text-primary mr-2" />
              Key Learnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lessonsLearned.map((item, index) => (
                <div key={index} className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold text-foreground mb-1">{item.lesson}</h4>
                  <p className="text-sm text-muted-foreground">{item.insight}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Looking for Strategic Business Leadership?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              This case study demonstrates my experience in building and scaling successful ventures. 
              Whether you need strategic consulting, business development, or entrepreneurial leadership, 
              I can help drive your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onPageChange('contact')}
                className="bg-primary hover:bg-primary/90"
              >
                Discuss Partnership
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