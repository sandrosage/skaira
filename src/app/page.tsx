import { CtaBand } from "@/components/home/CtaBand";
import { Process } from "@/components/home/Process";
import { ScrollStory } from "@/components/home/ScrollStory";
import { Showcases } from "@/components/home/Showcases";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main id="inhalt" className="page-sheet">
        <ScrollStory />
        <Showcases />
        <Process />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
