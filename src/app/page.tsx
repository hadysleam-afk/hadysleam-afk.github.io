import Nav from "@/components/Nav";
import Menu from "@/components/Menu";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Work from "@/components/Work";
import More from "@/components/More";
import Video from "@/components/Video";
import Stack from "@/components/Stack";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Behavior from "@/components/Behavior";

export default function Page() {
  return (
    <>
      <div id="prog" aria-hidden="true" />
      <div className="bg" aria-hidden="true" />
      <Nav />
      <Menu />
      <main id="top">
        <Hero />
        <Ticker />
        <About />
        <Work />
        <More />
        <Video />
        <Stack />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Behavior />
    </>
  );
}
