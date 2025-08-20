import React, {useRef} from "react";
import Hero from "./components/Hero";
import Layout from "./components/common/Layout";
import { TracingBeam } from "./components/ui/tracing-beam";

export default function App() {

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const handleScroll = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' })
  };
  
  return(
    <>
      <Layout onScroll={handleScroll} refs={{ homeRef, aboutRef, projectsRef, contactRef}}>
          <div ref={homeRef}><Hero /></div>
          <div ref={aboutRef}></div>
          <div ref={projectsRef}></div>
          <div ref={contactRef}></div>
      </Layout>
    </>
  )
}