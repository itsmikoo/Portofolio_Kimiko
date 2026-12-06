import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SelectedWork } from '@/components/SelectedWork';
import { AboutSection } from '@/components/AboutSection';
import { CertificationsSection } from '@/components/CertificationsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { SectionDivider } from '@/components/ui/SectionHeading';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
