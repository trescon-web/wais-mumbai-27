import { MotionConfig } from 'framer-motion';
import { ScrollProgressBar } from './components/ScrollReveal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SeriesHighlightsSection } from './components/SeriesHighlightsSection';
import { AftermovieSection } from './components/AftermovieSection';
import { SpeakersSection } from './components/SpeakersSection';
import { AgendaSection } from './components/AgendaSection';
import { WhosInTheRoomSection } from './components/WhosInTheRoomSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PartnerWithUsSection } from './components/PartnerWithUsSection';
import { TicketsSection } from './components/TicketsSection';
import { FaqSection } from './components/FaqSection';
import { OrganizerSection } from './components/OrganizerSection';
import { SITE_META } from './data/siteData';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#030814] text-[#071224]">
        {/* Subtle Global Top Scroll Progress Rail */}
        <ScrollProgressBar />

        {/* 1. Nav (sticky) */}
        <Navbar />

        <main id="main-content">
          {/* 2. Hero */}
          <HeroSection />

          {/* 3 & 4. Combined Series Highlights / Our Reach Auto-Shifting Band */}
          <SeriesHighlightsSection />

          {/* What Clients Say About Us Video Showcase */}
          <AftermovieSection
            id="client-stories"
            widgetId={1}
            headingLead="What clients"
            headingAccent="say about us"
            videoUrl={SITE_META.youtubeReelUrl}
            videoTitle="What Clients Have to Say About World AI Show India Edition"
            posterCaption="WORLD AI SHOW INDIA — WHAT CLIENTS SAY ABOUT US"
            showTopBorder={false}
          />

          {/* 5. Past Series Speakers */}
          <SpeakersSection />

          {/* 6. Five pillars */}
          <AgendaSection />

          {/* 7. Who's in the room */}
          <WhosInTheRoomSection />

          {/* 8. Testimonials (Logo Wall + 3D Coverflow Quotes) */}
          <TestimonialsSection />

          {/* 9. Partner with us (Media Partner + Association Partner) */}
          <PartnerWithUsSection />

          {/* 10. Tickets (Delegate Pass) */}
          <TicketsSection />

          {/* 11. FAQ */}
          <FaqSection />

          {/* 12. Watch World AI Show 2019 Aftermovie Showcase (Below FAQs) */}
          <AftermovieSection
            id="aftermovie"
            widgetId={2}
            headingLead="Watch World AI Show"
            headingAccent="2019 Aftermovie"
            videoUrl={SITE_META.youtubeAftermovieUrl}
            videoTitle="Watch World AI Show 2019 Aftermovie"
            posterCaption="WORLD AI SHOW 2019 — OFFICIAL AFTERMOVIE"
            showTopBorder={true}
          />

          {/* Organised by Trescon Signature Band */}
          <OrganizerSection />
        </main>

        {/* Site Footer & Dynamic Anti-Collision Scroll-to-Top */}
        <FooterSection />
      </div>
    </MotionConfig>
  );
}

export default App;
