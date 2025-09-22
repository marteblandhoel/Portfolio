import { ArrowLeft, Play, Camera, Edit, Share2, Award, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface ProjectMediaPageProps {
  onPageChange: (page: string) => void;
}

export function ProjectMediaPage({ onPageChange }: ProjectMediaPageProps) {
  const projectOverview = {
    title: "Sustainable Living Campaign",
    client: "EcoFuture Foundation",
    duration: "2 months",
    role: "Creative Director & Producer",
    team: "1 Videographer, 1 Editor, 1 Motion Designer",
    objective: "Create compelling visual content to raise awareness about sustainable living practices",
    impact: "Reached 2.5M+ people across social platforms with 300k+ engagements"
  };

  const deliverables = [
    {
      type: "Hero Video",
      duration: "90 seconds",
      description: "Main campaign video showcasing sustainable lifestyle changes",
      views: "1.2M views"
    },
    {
      type: "Social Media Series",
      duration: "15-30 seconds",
      description: "6 short-form videos for Instagram and TikTok",
      views: "800k total views"
    },
    {
      type: "Photography Set",
      duration: "60+ images",
      description: "Product and lifestyle photography for campaign materials",
      views: "Featured in 15+ publications"
    },
    {
      type: "Motion Graphics",
      duration: "Various",
      description: "Animated infographics and lower thirds",
      views: "Used across all video content"
    }
  ];

  const productionProcess = [
    {
      phase: "Pre-Production",
      activities: ["Concept development", "Storyboarding", "Location scouting", "Talent casting"],
      duration: "2 weeks"
    },
    {
      phase: "Production",
      activities: ["Video shooting", "Photography sessions", "B-roll capture", "Interviews"],
      duration: "1 week"
    },
    {
      phase: "Post-Production",
      activities: ["Video editing", "Color grading", "Motion graphics", "Audio mixing"],
      duration: "3 weeks"
    },
    {
      phase: "Distribution",
      activities: ["Platform optimization", "A/B testing", "Performance tracking", "Community management"],
      duration: "2 weeks"
    }
  ];

  const tools = [
    "Adobe Premiere Pro",
    "After Effects",
    "Photoshop",
    "Lightroom",
    "DaVinci Resolve",
    "Cinema 4D"
  ];

  const metrics = [
    { label: "Total Reach", value: "2.5M+", description: "People reached across platforms" },
    { label: "Engagement Rate", value: "12.3%", description: "Above industry average of 4.2%" },
    { label: "Share Rate", value: "8.7%", description: "Content shared by viewers" },
    { label: "Campaign ROI", value: "340%", description: "Return on marketing investment" }
  ];

  const awards = [
    "Silver Award - Regional Marketing Excellence",
    "Best Social Impact Campaign - Digital Media Awards",
    "People's Choice - Sustainability Film Festival"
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
              <Badge className="bg-primary text-primary-foreground">Digital Media</Badge>
              <Badge variant="outline">Video Production</Badge>
              <Badge variant="outline">Photography</Badge>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {projectOverview.title}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-6">
              {projectOverview.objective}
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

            <div className="p-4 bg-primary/10 rounded-lg">
              <p className="text-primary font-medium">
                <Eye className="inline w-4 h-4 mr-2" />
                {projectOverview.impact}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Video Showcase */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="p-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Featured Content</h3>
            
            {/* Main Video */}
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/40 rounded-lg mb-6 relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm opacity-80">Hero Campaign Video</p>
                <p className="font-medium">90 seconds • 1.2M views</p>
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              {['Social Cut 1', 'Social Cut 2', 'Behind Scenes', 'Motion Graphics'].map((title, index) => (
                <div key={index} className="aspect-video bg-gradient-to-br from-secondary/40 to-accent/20 rounded-lg relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white" fill="white" />
                  </div>
                  <div className="absolute bottom-2 left-2 text-white">
                    <p className="text-xs font-medium">{title}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Deliverables */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Project Deliverables</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {deliverables.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 border border-border/50 rounded-lg">
                  <div className="text-primary mt-1">
                    {item.type.includes('Video') ? <Play className="w-5 h-5" /> : 
                     item.type.includes('Photography') ? <Camera className="w-5 h-5" /> : 
                     <Edit className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{item.type}</h4>
                      <Badge variant="outline" className="text-xs">{item.duration}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                    <p className="text-sm text-primary font-medium">{item.views}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Production Process */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Production Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {productionProcess.map((phase, index) => (
                <div key={index} className="relative">
                  {index < productionProcess.length - 1 && (
                    <div className="absolute left-0 top-8 w-px h-full bg-border" />
                  )}
                  <div className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-foreground">{phase.phase}</h4>
                        <Badge variant="secondary" className="text-xs">{phase.duration}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {phase.activities.map((activity, actIndex) => (
                          <Badge key={actIndex} variant="outline" className="text-xs">
                            {activity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Campaign Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {metrics.map((metric, index) => (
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

            {/* Awards */}
            <div className="border-t border-border/50 pt-6">
              <h4 className="font-semibold text-foreground mb-4 flex items-center">
                <Award className="w-4 h-4 mr-2 text-primary" />
                Recognition & Awards
              </h4>
              <ul className="space-y-2">
                {awards.map((award, index) => (
                  <li key={index} className="flex items-center text-sm text-muted-foreground">
                    <span className="text-primary mr-3">•</span>
                    {award}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Tools & Technologies */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Tools & Software</CardTitle>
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

        {/* CTA */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Ready to Create Compelling Visual Content?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              This campaign demonstrates my ability to create impactful visual stories that resonate with audiences 
              and drive meaningful engagement. Let's discuss your next media project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onPageChange('contact')}
                className="bg-primary hover:bg-primary/90"
              >
                Start Your Campaign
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