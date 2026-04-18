const projects = [
  {
    title: 'Suvernada Foundation website',
    description:
      'Responsive NGO site with React and Firebase: real-time notifications and journal system.',
    link: 'https://suvernadafoundation.com/',
  },
  {
    title: 'Mess Management',
    description:
      'MERN stack with JWT: role-based access for admins, students, and employees—inventory tracking, expense logging, and dining schedule visibility.',
    link: 'https://github.com/sainti845/Mess-management-full-stack-project',
  },
  {
    title: 'RSS Generator',
    description:
      'RSS publishing prototype (React + Express): build feeds and publish audio to Spotify, YouTube, Amazon Podcast, and Apple Music.',
    link: 'https://github.com/sainti845/rss_feed',
  },
  {
    title: 'ResumeFinder',
    description:
      'An AI powered resume parser that allows you to query details and make ATS parsable resume JSON struct.',
    link: 'https://github.com/sainti845/ResumeFinder',
  },
  {
    title: 'ExerciseDb',
    description:
      'Responsive web app built with HTML, CSS and JavaScript: choose from 3000+ exercises with YouTube recommendations per exercise.',
    link: 'https://github.com/sainti845/ExerciseDb',
  },
  {
    title: 'ReactMeals',
    description:
      'A React web application with Google Firebase as backend; users can order meals and orders are stored in Firebase.',
    link: 'https://react-deployment-demo-f33cb.web.app',
  },
  {
    title: 'Student Database',
    description:
      'Online code and Markdown editor built with React: HTML, CSS, JS with instant preview; Markdown with GFM, custom HTML, toolbar, and auto-save via Local Storage.',
    link: 'https://sainti845.github.io/Student-database/',
  },
];

const ProjectGrid = () => {
  return (
    <div className="container mx-auto p-4">
      <span className="text-xl">Projects 🪄🎨:</span>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            data-aos="flip-down"
            data-aos-offset="2"
            data-aos-duration="1000"
            data-aos-easing="ease-in-out"
            key={index}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-gray-700 mb-4">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-black border-2 border-orangered rounded-lg font-semibold transition-all duration-300 ease-in-out hover:text-orangered hover:border-red-400 hover:shadow-lg"
            >
              Visit Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectGrid;
