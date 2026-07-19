import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { ScrollVideo } from "@/components/sections/ScrollVideo";

export default function Home() {
  return (
    <>
      <Hero />
      <ScrollVideo />
      <Services />
      <Gallery />
      <Reviews />
      <Contact />
    </>
  );
}
