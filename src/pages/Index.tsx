import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ProblemSection } from '@/components/ProblemSection';
import { EdgeTechnologySection } from '@/components/EdgeTechnologySection';
import { SolutionSection } from '@/components/SolutionSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { ProduceSection } from '@/components/ProduceSection';
import { ImpactSection } from '@/components/ImpactSection';
import { StorySection } from '@/components/StorySection';
import { FoundersSection } from '@/components/FoundersSection';
import { DemoSection } from '@/components/DemoSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero */}
        <HeroSection />

        {/* Problem */}
        <ProblemSection />

        {/* Edge Technology */}
        <EdgeTechnologySection />

        {/* Solution */}
        <SolutionSection />

        {/* How It Works */}
        <HowItWorksSection />

        {/* Produce */}
        <ProduceSection />

        {/* Impact */}
        <ImpactSection />

        {/* Story */}
        <StorySection />

        {/* Founders */}
        <FoundersSection />

        {/* Demo */}
        <DemoSection />

        {/* Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;