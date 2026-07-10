import Hero from "./components/Hero";
import Features from "./components/Features";
import Stats from "./components/Stats";
import HomeServices from "./components/HomeServices";
import Process from "./components/Process";
import Clients from "./components/Clients";
import HomeTeam from "./components/HomeTeam";
import ProjectSlider from "./components/ProjectSlider";
import TestimonialSlider from "./components/TestimonialSlider";
import BlogPreview from "./components/BlogPreview";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <HomeServices />
      <ProjectSlider />
      <Process />
      <Clients />
      <HomeTeam />
      <TestimonialSlider />
      <BlogPreview />
      <CTA />
    </>
  );
}
