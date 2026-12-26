import AboutMe from "@/components/sections/about-me";
import Navbar from "@/components/layout/site-header";
import TechStack from "@/components/sections/tech-stack";
import Projects from "@/components/sections/projects";
export default function Home() {
  return (
    <div>
      <div className="bg-gradient-galaxy min-h-screen">
        <Navbar />
        <AboutMe />
        <TechStack />
      </div>
      <div className="mt-20">
        <Projects />
      </div>
    </div>
  );
}