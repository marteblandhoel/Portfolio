import { Download, Mail, Phone, MapPin, ExternalLink, Calendar, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

export function ResumePage() {
  const handleDownload = () => {
    // This would typically download a PDF version of the resume
    console.log('Download resume PDF');
  };

  const experience = [
    {
      title: "Digital Content Creator",
      company: "TV 2 Skole",
      period: "2023 - July 2025",
      location: "Bergen, Norway",
      description: [
        "Produced educational media content bridging complex concepts with engaging storytelling",
        "Developed digital design solutions for educational platforms",
        "Strengthened skills in marketing communication and interaction design",
        "Collaborated with editorial teams on content strategy and user engagement"
      ],
      technologies: ["Digital Design", "Content Creation", "Marketing Communication", "Interaction Design"]
    },
    {
      title: "Seminar Tutor - Prototyping & Interactive Technologies",
      company: "University of Bergen",
      period: "2024 - Present", 
      location: "Bergen, Norway",
      description: [
        "Taught students prototyping methodologies and design thinking processes",
        "Developed expertise in user involvement and design methodologies",
        "Built pedagogical and leadership skills through student mentoring",
        "Facilitated workshops on interactive technologies and UX principles"
      ],
      technologies: ["Prototyping", "Design Thinking", "User Research", "Interactive Design"]
    },
    {
      title: "Leadership Roles - Student Organizations",
      company: "ReMIX & Enter Organizations",
      period: "2022 - Present",
      location: "Bergen, Norway",
      description: [
        "Coordinated events and managed organizational activities",
        "Developed and executed social media strategies for brand building",
        "Led community engagement initiatives and member recruitment",
        "Enhanced skills in digital marketing and organizational leadership"
      ],
      technologies: ["Event Coordination", "Social Media Strategy", "Brand Building", "Community Management"]
    },
    {
      title: "Customer Service Representative",
      company: "Retail & Hospitality Sector",
      period: "2021 - 2023",
      location: "Norway",
      description: [
        "Developed strong communication and problem-solving skills",
        "Built expertise in relationship management with diverse audiences",
        "Enhanced adaptability and collaboration skills in fast-paced environments",
        "Gained valuable insights into user needs and customer experience"
      ],
      technologies: ["Customer Service", "Communication", "Problem Solving", "Relationship Management"]
    }
  ];

  const education = [
    {
      degree: "Bachelor in Media and Interaction Design",
      school: "University of Bergen",
      period: "2022 - Present (3rd Year)",
      honors: "Specializing in UX Design and Digital Innovation"
    },
    {
      degree: "Exchange Semester - Business, Marketing & Management",
      school: "RMIT University",
      period: "2024",
      honors: "International Business and Marketing Focus"
    }
  ];

  const skills = {
    "UX Design": ["User Research", "Prototyping", "Interaction Design", "Design Thinking", "User Journey Mapping", "Wireframing"],
    "Business": ["Business Strategy", "Product Management", "Market Analysis", "Innovation Management", "Entrepreneurship", "Strategic Planning"],
    "Digital Marketing": ["Content Strategy", "Social Media Marketing", "Brand Building", "Marketing Communication", "Community Engagement", "Digital Analytics"],
    "Tools & Technologies": ["Figma", "Adobe Creative Suite", "Prototyping Tools", "Design Systems", "User Testing", "Project Management"]
  };

  const achievements = [
    "Successfully balanced academic excellence with professional work at TV 2 Skole",
    "Developed leadership skills through active roles in multiple student organizations",
    "Gained international business perspective through exchange semester at RMIT University",
    "Built comprehensive skill set combining UX design with business management expertise"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Marte Blandhøl
                </h1>
                <p className="text-xl text-muted-foreground mb-4">
                  UX Design Student • Business Management • Digital Marketing • Entrepreneurship
                </p>
                <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-primary" style={{color: 'rgb(61, 90, 43)'}} />
                    marte.blandhoel@gmail.com
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-primary" style={{color: 'rgb(61, 90, 43)'}} />
                    +47 903 63 767
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-primary" style={{color: 'rgb(61, 90, 43)'}} />
                    Oslo & Bergen, Norway
                  </div>
                </div>
              </div>
              <Button 
                onClick={handleDownload}
                className="bg-primary hover:bg-primary/90 mt-4 md:mt-0"
                style={{backgroundColor: 'rgb(61, 90, 43)', color: 'white'}}
              >
                <Download className="mr-2 w-4 h-4" />
                Download PDF
              </Button>
            </div>
            
            <Separator className="mb-6" />
            
            <p className="text-muted-foreground leading-relaxed">
              Media and interaction design student with a strong foundation in UX design, business management, and digital marketing. 
              Currently pursuing a bachelor's degree at University of Bergen with international business experience from RMIT University. 
              Passionate about creating user-centered solutions that balance human needs with business goals, with aspirations in product and innovation management.
            </p>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-foreground">
              <Calendar className="w-5 h-5 text-primary mr-2" style={{color: 'rgb(61, 90, 43)'}} />
              Professional Experience
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {experience.map((job, index) => (
              <div key={index} className="relative">
                {index < experience.length - 1 && (
                  <div className="absolute left-0 top-8 w-px h-full bg-border" />
                )}
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" style={{backgroundColor: 'rgb(61, 90, 43)'}} />
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{job.title}</h3>
                      <span className="text-sm text-muted-foreground">{job.period}</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center mb-3">
                      <p className="text-primary font-medium" style={{color: 'rgb(61, 90, 43)'}}>{job.company}</p>
                      <span className="text-sm text-muted-foreground md:ml-2">• {job.location}</span>
                    </div>
                    <ul className="space-y-1 mb-4 text-sm text-muted-foreground">
                      {job.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-foreground">
              <Award className="w-5 h-5 text-primary mr-2" style={{color: 'rgb(61, 90, 43)'}} />
              Education
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" style={{backgroundColor: 'rgb(61, 90, 43)'}} />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                    <span className="text-sm text-muted-foreground">{edu.period}</span>
                  </div>
                  <p className="text-primary font-medium" style={{color: 'rgb(61, 90, 43)'}}>{edu.school}</p>
                  {edu.honors && (
                    <p className="text-sm text-muted-foreground">{edu.honors}</p>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Core Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(skills).map(([category, skillList]) => (
                <div key={category}>
                  <h4 className="font-semibold text-foreground mb-3">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Achievements */}
        <Card className="bg-white/60 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-foreground">Key Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start text-sm text-muted-foreground">
                  <span className="text-primary mr-3 mt-1" style={{color: 'rgb(61, 90, 43)'}}>▪</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}