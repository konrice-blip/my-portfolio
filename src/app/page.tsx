import AboutMe from "@/components/sections/about-me";
import Navbar from "@/components/layout/site-header";
import TechStack from "@/components/sections/tech-stack";
export default function Home() {
  return (
    <div className="bg-gradient-galaxy min-h-screen">
      <Navbar />
      <AboutMe />
      <TechStack />
    </div>
  );
}