import { Timeline } from './timeline';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { koolioSoftwareEngineerStartDate } from '../../config/experience';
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

  const koolioSoftwareEngineerTenure = formatTenureShort(koolioSoftwareEngineerStartDate);

  const data = [
    {
      title: 'koolio.ai',
      content: (
        <div {...aosProps}>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-sm font-normal mb-2">
            Software Engineer · Full-time — Jul 2024 – Present ({koolioSoftwareEngineerTenure}) — Palo Alto,
            California, United States · Remote
          </p>
          <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mb-4 border border-orange-500">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Built an end-to-end audio editing web application (Koolio 2.0) using React and Redux, enabling
              real-time waveform visualization and editing.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Migrated the application from Vanilla JavaScript to a React + Redux architecture, improving
              scalability and maintainability; used IndexedDB for efficient client-side metadata storage.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Developed RESTful APIs using Express and managed data with PostgreSQL.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Implemented real-time communication using Socket.io.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Designed and implemented real-time collaborative editing with a locking mechanism, ensuring
              synchronized updates across users.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Implemented OAuth 2.0 authentication for secure login with Google.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Built an RSS-based publishing system integrating platforms like Spotify, YouTube, and others.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Developed an admin dashboard and feature flag system for controlled feature releases.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Mentored interns and contributed to architectural decisions and code reviews.
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'koolio.ai',
      content: (
        <div {...aosProps}>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-sm font-normal mb-2">
            Software Development Intern — Jun 2023 – Jun 2024 (1 yr 1 mo) — Palo Alto, California, United
            States · Remote
          </p>
          <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 mb-4 border border-orange-500">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Developed responsive and reusable UI components using JavaScript, ensuring consistent
              cross-device user experience.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Optimized API calls and improved state handling, enhancing application performance and reducing
              load times.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Integrated frontend with backend APIs, enabling real-time data synchronization across services.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Built audio editing features using WaveSurfer.js for waveform visualization and segment-based
              editing.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Implemented AI-powered media generation using OpenAI, Google Gemini, and Anthropic APIs.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Integrated image generation using DALL·E and Stable Diffusion APIs.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Designed a history restore system for audio editing, enabling version preview and rollback.
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
              🚀 Developed a real-time upload progress tracker using AWS S3.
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
