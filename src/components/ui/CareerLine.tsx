import { Timeline } from './timeline';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { airiqStartDate } from '../../config/experience';
import { formatTenureShort } from '../../utils/tenureUtils';

const aosProps = {
  'data-aos': 'flip-down' as const,
  'data-aos-offset': '2',
  'data-aos-duration': '1000',
  'data-aos-easing': 'ease-in-out' as const,
};

export function CareerLine() {
  useEffect(() => {
    AOS.init();
  }, []);

  const airiqTenure = formatTenureShort(airiqStartDate);

  const data = [
    {
      title: 'AirIQ B2B Online',
      content: (
        <div {...aosProps}>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-sm font-normal mb-2">
            Software Development Engineer I · Full-time — Jun 2026 – Present ({airiqTenure}) — India
          </p>
          <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mb-4 border border-orange-500 space-y-2">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Integrated 5–7 airline providers into the booking platform in Go, spanning GDS (Travelport,
              Travelport NDC) and LCCs (Flydubai, Fly91, Air India Express), normalizing divergent provider APIs and
              business rules behind a common internal interface.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Implemented the full airline reservation lifecycle: booking, post-booking management, cancellation,
              and ticket reissue, coordinating provider calls, reservation data, and business rules across services.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Independently built the commission calculation engine supporting fixed, percentage-based,
              airline-specific, and agent-specific rules, applied dynamically per booking context and shared across all
              integrations without duplicated logic.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Designed distributed booking reliability using PostgreSQL ACID transactions with orchestrated Sagas and
              compensating actions, plus retry and timeout handling to keep bookings consistent through provider
              failures.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Co-designed a microservices architecture with REST-based service communication and built a centralized
              airline credential service for encrypted credential storage, provider authentication, and token lifecycle
              management.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Implemented credit card booking flows that pass card details to airline providers in provider-specific
              requests; contributed frontend features as needed.
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Koolio.ai',
      content: (
        <div {...aosProps}>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-sm font-normal mb-2">
            Software Engineer · Full-time — Jun 2024 – Jun 2026 (2 yrs 1 mo) — Palo Alto, United States · Remote
          </p>
          <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mb-4 border border-orange-500 space-y-2">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Architected RESTful APIs in Go (Huma) with clean service boundaries and middleware for auth, logging,
              and error handling.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Engineered real-time collaboration with Socket.IO and Redis Pub/Sub, scaling from MVP to thousands of
              concurrent sessions with a conflict-free locking mechanism.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Integrated AI media generation APIs (Riffusion, AudioGen, MusicGen, DALL-E) to power on-demand music,
              sound effects, and image generation in the editor.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Built the comments and highlights backend (time-stamped annotations on audio with real-time sync), an
              RSS publishing pipeline for Spotify, YouTube, and Apple Podcasts, and an admin dashboard with feature
              flags for gradual rollouts.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Managed GCS media storage: signed URLs, lifecycle policies, and multipart uploads for large audio
              assets.
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Koolio.ai',
      content: (
        <div {...aosProps}>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-sm font-normal mb-2">
            Software Development Engineering Intern — Jun 2023 – Jun 2024 (1 yr 1 mo) — Palo Alto, United States ·
            Remote
          </p>
          <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mb-4 border border-orange-500 space-y-2">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Migrated a Vanilla JS codebase to React + Redux to build Koolio 2.0, an audio editor with real-time
              waveform visualization and segment-based editing (Wavesurfer.js, IndexedDB).
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Built a history restore system (preview and one-click rollback) and a real-time upload progress tracker
              using AWS S3 multipart uploads.
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Suvernada Foundation',
      content: (
        <div {...aosProps}>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-sm font-normal mb-2">
            Frontend Web Developer Intern — Jul 2023 – Aug 2023 (2 mos) — Pantnagar · Remote
          </p>
          <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mb-4 border border-orange-500">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Built a responsive website using React.js to showcase NGO initiatives, agricultural programs,
              and workshops.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Integrated backend services using Firebase for dynamic content management and real-time
              announcements.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Implemented a notification system and journal module to publish updates and track ongoing field
              activities.
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Timeline data={data} />
    </>
  );
}
