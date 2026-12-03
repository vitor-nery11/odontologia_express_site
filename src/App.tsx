import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsBand } from './components/MetricsBand';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DigitalWorkflowSection } from './components/DigitalWorkflowSection';
import { AboutClinicSection } from './components/AboutClinicSection';
import { ReviewsSection } from './components/ReviewsSection';
import { AppointmentLocationSection } from './components/AppointmentLocationSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1B1916]">
      <Navbar />
      <main>
        <Hero />
        <MetricsBand />
        <TreatmentsSection />
        <DigitalWorkflowSection />
        <AboutClinicSection />
        <ReviewsSection />
        <AppointmentLocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
