import { Button } from "@/components/retroui/Button";
import PortfolioNavbar from "@/components/Navbar";

import Image from "next/image";

import Hero from "@/components/ui/Hero";

import About from "@/components/ui/About";

import ProjectsExperience from "@/components/ui/Project_main";
import SkillsProficiency from "@/components/ui/Skill";
import EducationSection from "@/components/ui/EDU";
import ContactSection from "@/components/ui/Contact-Section";

export default function Home() {
  return (
    <>
    
{/* <PortfolioNavbar />   */}
    
    

    
       

      <main className="bg-[#fff9f0]">
        <PortfolioNavbar /> 
        <Hero />
        <About />
        {/* <SkillsProficiency /> */}
      
        <ProjectsExperience />
        <EducationSection />
        <ContactSection />
        
       
      </main>
      
    
      
      
    </>
  );
}
