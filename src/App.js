import  Navbar  from "./scenes/Navbar";
import { useEffect, useState } from "react";
import useMediaQuery from './hooks/useMediaQuery';
import DotGroup from './scenes/DotGroup';
import Landing from './scenes/Landing.jsx';
import LineGradient from "./components/LineGradient.jsx";
import MySkils from "./scenes/MySkills.jsx";
import Projects from "./scenes/Projects.jsx";
import Testimonials from "./scenes/Testimonials.jsx";
import Contact from "./scenes/Contact.jsx"


function App() {
  
  const [selectedPage, setSelectedPage] = useState("home");
  const [isTopOfPage, setIsTopOfPage] = useState(true);
  const isAboveMediumScreen = useMediaQuery("(min-width: 1060px)");
  

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
       
      };
      if (window.scrollY !== 0) setIsTopOfPage(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <div className="App bg-deep-blue">
      <Navbar
      isTopOfPage={isTopOfPage}
        selectedPage={selectedPage}
        setSelectedPage={setSelectedPage}
      />
      <div className="w-5/6 mx-auto md:h-full">
        {isAboveMediumScreen && (
          <DotGroup
          selectedPage={selectedPage}
          setSelectedPage={setSelectedPage}
          />
          )}
          <Landing selectedPage={setSelectedPage}/>


        </div>
            <LineGradient/>
          <div className="w-5/6 mx-auto md:h-full " >
             <MySkils/>
          </div>
          <LineGradient/>
          <div className="w-5/6 mx-auto">
            <Projects/>
          </div>
          <LineGradient/>

          <div className="w-5/6 mx-auto md:h-full">
            <Testimonials/>
          </div>
          <LineGradient/>
          <div className="w-5/6 mx-auto md:h-full">
            <Contact/>
          </div>

    </div>
  );
}

export default App;
