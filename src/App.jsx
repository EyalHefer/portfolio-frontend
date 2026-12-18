import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection'; // ייבוא הרכיב החדש
import ProjectsSection from './components/ProjectsSection';
import ContributionsSection from './components/ContributionsSection';
import ContactSection from './components/ContactSection';

function App() {
  return (
    <div>
      <HeroSection />
      <AboutSection /> {/* הצגת אזור האודות */}
      <ProjectsSection />
      <ContributionsSection />
      <ContactSection />
    </div>
  )
}

export default App;