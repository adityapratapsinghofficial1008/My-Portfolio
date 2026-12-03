import AboutSection from "./components/AboutSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import CustomScrollbar from "./components/CustomScrollbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import JourneySection from "./components/JourneySection.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import MotionToggle from "./components/MotionToggle.jsx";
import ProofStrip from "./components/ProofStrip.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import StackSection from "./components/StackSection.jsx";
import WorkSection from "./components/WorkSection.jsx";
import useRevealOnScroll from "./hooks/useRevealOnScroll.js";

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <CustomScrollbar />
      <div className="grain" aria-hidden="true" />
      <div className="columns" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <SiteHeader />
      <div className="page">
        <main id="top">
          <HeroSection />
          <ProofStrip />
          <AboutSection />
          <WorkSection />
          <StackSection />
          <JourneySection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
      <MotionToggle />
    </>
  );
}