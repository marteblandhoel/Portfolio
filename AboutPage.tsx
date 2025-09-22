import { Download, Award, Users, Coffee } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import profileImage from 'figma:asset/b41b3db1654cb1d3c1155f536a12fbd88532fd0a.png';

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const skills = [
    { category: "UX Design", items: ["User Research", "Prototyping", "Interaction Design", "Design Thinking"] },
    { category: "Business", items: ["Strategic Planning", "Brand Management", "Market Analysis", "Innovation Management"] },
    { category: "Digital Marketing", items: ["Content Strategy", "Social Media", "Educational Media", "Brand Building"] },
    { category: "Leadership", items: ["Event Coordination", "Team Management", "Mentoring", "Community Engagement"] }
  ];

  const achievements = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "International Experience",
      description: "Exchange semester at RMIT University in business & marketing"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Student Leadership",
      description: "Active roles in ReMIX and Enter student organizations"
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Professional Experience",
      description: "Digital Content Creator at TV 2 Skole & Seminar Tutor"
    }
  ];

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-8">
            {/* Profile Photo */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img 
                  src={profileImage} 
                  alt="MB Profile" 
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary/10 shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center" style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}>
                  <span className="font-serif text-sm font-medium">MB</span>
                </div>
              </div>
            </div>
            <h1 className="font-serif text-foreground mb-6">
              About Me
            </h1>
          </div>
          <p className="lead text-muted-foreground max-w-2xl mx-auto">
            A media and interaction design student passionate about creating user-centered solutions that balance human needs with business goals.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Bio Section */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center text-foreground">
                  <span className="font-serif text-primary mr-3" style={{color: 'rgb(61, 90, 43)'}}>MB</span>
                  My Story
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  Hello! I'm a third-year media and interaction design student at the University of Bergen 
                  with a strong foundation in UX design, business management, and digital marketing. My 
                  academic journey has been enriched by an international exchange semester at RMIT University, 
                  focusing on business, marketing, and management.
                </p>
                <p>
                  Through my role as a Digital Content Creator at TV 2 Skole, I've gained hands-on experience 
                  producing educational media that bridges complex concepts with engaging storytelling. As a 
                  Seminar Tutor in prototyping and interactive technologies, I've developed both my technical 
                  expertise and leadership skills while mentoring fellow students.
                </p>
                <p>
                  My involvement in student organizations like ReMIX and Enter has strengthened my abilities 
                  in event coordination, social media strategy, and community engagement. I'm passionate about 
                  combining user-centered design with business acumen to create meaningful products and services, 
                  with aspirations to pursue a career in product and innovation management.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <div className="space-y-6">
            <h3 className="font-serif text-foreground mb-6">Key Highlights</h3>
            {achievements.map((achievement, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="text-primary mb-3 flex justify-center" style={{color: 'rgb(61, 90, 43)'}}>
                    {achievement.icon}
                  </div>
                  <h5 className="text-foreground mb-2">
                    {achievement.title}
                  </h5>
                  <p className="text-muted-foreground">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <Card className="bg-card border-border mb-12">
          <CardHeader>
            <CardTitle className="text-center text-foreground">
              Skills & Expertise
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skillGroup, index) => (
                <div key={index} className="text-center">
                  <h5 className="text-foreground mb-4">
                    {skillGroup.category}
                  </h5>
                  <ul className="space-y-3">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <li key={skillIndex} className="text-muted-foreground">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Philosophy Section */}
        <Card className="bg-card border-border mb-12">
          <CardHeader>
            <CardTitle className="text-center text-foreground">
              Design Philosophy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h5 className="text-foreground mb-3">
                  User-Centered Innovation
                </h5>
                <p className="text-muted-foreground">
                  Balancing user needs with business goals through research-driven design decisions
                </p>
              </div>
              <div>
                <h5 className="text-foreground mb-3">
                  Continuous Learning
                </h5>
                <p className="text-muted-foreground">
                  Embracing new challenges and staying curious about emerging technologies and methodologies
                </p>
              </div>
              <div>
                <h5 className="text-foreground mb-3">
                  Collaborative Growth
                </h5>
                <p className="text-muted-foreground">
                  Building strong relationships and learning from diverse perspectives in academic and professional settings
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="font-serif text-foreground mb-6">
            Let's Connect
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always excited about new opportunities, internships, and collaborative projects. 
            Whether you're looking for UX design expertise, business insights, or creative problem-solving, let's explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => onPageChange('resume')}
              variant="outline" 
              size="lg"
            >
              <Download className="mr-2 w-4 h-4" />
              View Resume
            </Button>
            <Button 
              onClick={() => onPageChange('contact')}
              size="lg"
              className="bg-primary hover:bg-primary/90"
              style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}