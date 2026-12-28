import { MapPin, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 fade-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover my journey in AI, machine learning, and data science
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6 slide-up">
              <Card className="p-8 neon-border">
                <div className="space-y-6">
                  <h3 className="font-playfair text-2xl font-semibold text-primary mb-3">
                    AI/ML Researcher &amp; Computer Vision Specialist
                  </h3>
                  
                  <p className="font-playfair text-base leading-relaxed text-muted-foreground/90 mb-4">
                    I’m an MPhil Computer Science researcher working across deep learning, medical imaging, and applied AI. My thesis benchmarks modern segmentation architectures for 3D brain tumour understanding.
                  </p>
                  
                  <p className="font-playfair text-base leading-relaxed text-muted-foreground/90 mb-4">
                    I work across the full AI stack—from classical machine learning and deep learning to modern LLM applications, multilingual assistants, and explainable AI systems.
                  </p>
                  
                  <p className="font-playfair text-base leading-relaxed text-muted-foreground/90">
                    My applied work includes AI Cardio Assistant, AfriLearn AI Tutor, CrisisGPT, and ShopGPT. I’m interested in research collaborations, practical AI products, and fully funded PhD opportunities.
                  </p>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Pakistan</span>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      <a 
                        href="https://drive.google.com/file/d/1sLtg4vr4zjvbf39W14sOC_6MCJDpY7ni/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label="View Motsim's CV"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        View My Resume
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Stats & Achievements */}
            <div className="grid grid-cols-2 gap-6 slide-up">
              <Card className="p-6 text-center card-hover neon-border">
                <div className="text-3xl font-bold text-primary mb-2">3×</div>
                <div className="text-sm text-muted-foreground">CGPA / 4.0</div>
              </Card>
              
              <Card className="p-6 text-center card-hover neon-border">
                <div className="text-3xl font-bold text-primary mb-2">4+</div>
                <div className="text-sm text-muted-foreground">AI Systems</div>
              </Card>
              
              <Card className="p-6 text-center card-hover neon-border">
                <div className="text-3xl font-bold text-primary mb-2">2</div>
                <div className="text-sm text-muted-foreground">Research Manuscripts</div>
              </Card>
              
              <Card className="p-6 text-center card-hover neon-border">
                <div className="text-3xl font-bold text-primary mb-2">35+</div>
                <div className="text-sm text-muted-foreground">GitHub Repositories</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
