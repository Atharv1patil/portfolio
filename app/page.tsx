import { Button } from "@/components/retroui/Button";
import PortfolioNavbar from "@/components/Navbar";

import Image from "next/image";
// import CommerceCard from "@/components/ui/CC";
import Hero from "@/components/ui/Hero";
// import PopoverStyleDefault from "@/components/ui/CC";
import ProjectsSection from "@/components/ui/Project-Section";
import SkillsSection from "@/components/ui/Skills-Section";
import About from "@/components/ui/About";
// import DoodlePortfolioHero from "@/components/ui/CC";
import Projects from "@/components/ui/Project";
// import { Projec } from "@/components/ui/CC";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import ProjectsShowcases from "@/components/ui/CC";
import InteractiveProcessSection from "@/components/ui/Text";
import ProjectsExperience from "@/components/ui/Text";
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
        <SkillsProficiency />
      
        <ProjectsExperience />
        <EducationSection />
        <ContactSection />
        
       
      </main>
      
    
      
      
    </>
  );
}
