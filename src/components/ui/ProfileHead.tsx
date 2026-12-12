import { FaEnvelope, FaGithub, FaLinkedin, FaArrowDown } from 'react-icons/fa';
import { SiCodechef } from 'react-icons/si';
import { IconCloudDemo } from './IconCloudDemo';
import HyperText from './HyperText';
const resumeLink = "https://drive.google.com/file/d/1jeb-Sec3qNMyiPfLBVxZn0-AMZxOoYa-/view";

const ProfileHead = () => {

  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };


  return (
    <div className="h-screen w-full flex flex-col items-center justify-center container px-4 py-6 mx-auto lg:py-16 lg:px-0">
      <section className="h-full w-full grid grid-cols-12 gap-4 ">
        <div className="sm:col-span-7 col-span-12 flex flex-col justify-center text-justify">
          <div className="text-2xl">
            Hey there <span className='wave'>👋</span>, I'm <div className="text-4xl font-bold ">
              <HyperText
              text="Ayush Kapruwan"
            /></div>
          </div>
          <div className="text-xl mt-2">
            Software Development Engineer I @ AirIQ B2B Online
          </div>
          <div className="text-lg mt-4">
            Software engineer with 3+ years of experience, primarily backend. Built Go microservices and
            Saga-orchestrated booking workflows for airline distribution (GDS/NDC/LCC), along with real-time
            collaboration systems. Owned business-critical logic such as commission calculation, with a focus on
            reliability, third-party integrations, and problem solving (5★ on CodeChef).
          </div>
          <div className='mt-6 '>
            <a
              href={resumeLink}
              download="Ayush_Kapruwan_Resume.pdf"
              className="px-4 py-2 text-black border-2 border-orangered rounded-lg font-semibold transition-all duration-300 ease-in-out hover:text-orangered hover:border-red-400 hover:shadow-lg "
            >
              Download Resume
            </a>

          </div>
          <div className="flex mt-6 space-x-4">
            <p className='text-xl'>Contact @ </p>
            <a href="https://github.com/sainti845" target="_blank" rel="noopener noreferrer">
              <FaGithub size={36} />
            </a>
            <a href="https://www.linkedin.com/in/ayush-kapruwan-96117a213/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin size={36} />
            </a>
            <a href="https://www.codechef.com/users/yush845" target="_blank" rel="noopener noreferrer">
              <SiCodechef size={36} />
            </a>
            <a href="mailto:ayush.kapruwan845@gmail.com" target="_blank" rel="noopener noreferrer">
              <FaEnvelope size={36} />
            </a>
          </div>
        </div>
        <div className="sm:col-span-5 col-span-12 flex items-center justify-center">
          <IconCloudDemo />
        </div>
      </section>
      <button
        onClick={scrollToNextSection}
        className="hidden lg:flex items-center justify-center text-orangered border-2 border-orangered rounded-full w-10 h-10 absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hover:border-red-400"
      >
        <FaArrowDown size={20} />
      </button>
    </div>
  )
}

export default ProfileHead
