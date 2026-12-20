import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Header from "./_shared/Header";
import Hero from "./_shared/Hero";
import ProjectList from "./_shared/ProjectList";
export default function Home() {
  return (
    <div>
      <Header/>
      <Hero/>
      <ProjectList/>
      <div className="absolute -top-40 -left-40 h-125 w-125 bg-blue-800/25 blur-[120px] rounded-full"/>
      <div className="absolute top-20 -right-50 h-125 w-125 bg-purple-500/25 blur-[120px] rounded-full"/>
      <div className="absolute -bottom-50 left-1/3 h-125 w-125 bg-blue-950/37 blur-[120px] rounded-full"/>
      <div className="absolute top-50 left-1/2 h-125 w-125 bg-sky-400-950/37 blur-[120px] rounded-full"/>
    </div>
  );
}
