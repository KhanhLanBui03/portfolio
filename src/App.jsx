import { useEffect } from "react";
import Hero from "./components/hero/hero"
import Skills from "./components/skills/Skills"
import Aos from "aos";
import 'aos/dist/aos.css'
import Experience from "./components/experience/Experience";
import Contact from "./components/contact/Contact";
import Projects from "./components/projects/Projects";
import Footer from "./components/footer/Footer";

function App() {
  
  useEffect(()=>{
    Aos.init({
      duration: 1000,
    });
  },[]);
  return (
    <main>
      <Hero/>
      <Skills/>
      <Experience/>
      <Projects/>
      <Contact/>
      <Footer/>
    </main>
  )
}

export default App
