
import './App.css'
import { CareerLine } from './components/ui/CareerLine'
import ProfileHead from './components/ui/ProfileHead'
import ProjectGrid from './components/ui/ProjectGrid'
import NavBar from './components/ui/NavBar'
import Myloader from './components/ui/Myloader'
import { useState,useEffect } from 'react'

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (<>
  {
      loading ? <><Myloader/></>: (<div>
        <NavBar />
        <div id="about" ><ProfileHead /></div>
        <div id="experience"><CareerLine /></div>
        <div id="projects"><ProjectGrid /></div>
        <div id="passion">
          <div className=' container flex flex-wrap px-4 pt-2 mx-auto text-xl'>Hobbies:</div>
          <div className=' container flex flex-wrap px-4 pt-2 mx-auto pb-8'>
            Outside of work, I enjoy adventure activities like trekking and rafting, and I've recently started
            exploring surfing. I also love going for a run every day, and spending time reading and writing.
          </div>
        </div>
        <div className="text-center mt-10 mb-8 py-6 px-4 text-neutral-700">
          Made with ❤️ by Ayush Kapruwan
        </div>
      </div>)
}
  </>  
  )
}

export default App
