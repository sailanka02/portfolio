import PageShell from "@/components/PageShell";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import About from "@/components/home/About";
import Stats from "@/components/home/Stats";
import SelectedWork from "@/components/home/SelectedWork";

export default function Home() {
  return (
    <PageShell padTop={false}>
      <Hero />
      <Marquee />
      <About />
      <Stats />
      <SelectedWork />
    </PageShell>
  );
}
