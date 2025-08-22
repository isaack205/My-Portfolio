import React, {useRef} from "react";
import Hero from "./components/Hero";
import Layout from "./components/common/Layout";
import { TracingBeam } from "./components/ui/tracing-beam";
import AboutMe from "./components/About";
import { Vortex } from './components/ui/vortex';
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { Toaster } from "sonner";

export default function App() {

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const handleScroll = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' })
  };
  
  return(
    <div className="relative overflow-hidden">
      <Toaster richColors position="top-right"/>

      <Vortex backgroundColor="black" containerClassName="fixed inset-0 z-[-10]">
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </Vortex>

      <div className="relative z-10 text-white">
        <Layout onScroll={handleScroll} refs={{ homeRef, aboutRef, projectsRef, contactRef}}>

          <main className="min-h-screen">
            <div ref={homeRef}><Hero onScroll={handleScroll} refs={{ projectsRef, contactRef }}/></div>
            <div ref={aboutRef}><AboutMe /></div>
            <div ref={projectsRef}><Projects /></div>
            <Skills />
            <Experience />
            <Education />
            <div ref={contactRef}><Contact /></div>
          </main>

        </Layout>
      </div>
    </div>
  )
}