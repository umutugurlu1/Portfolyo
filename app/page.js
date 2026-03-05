import BackgroundEffects from "./components/BackgroundEffects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import References from "./components/References";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export default function Home() {
  return (
    <>
      <BackgroundEffects />
      <Navbar />

      <main className="container">
        <div id="anasayfa">
          <Hero />
        </div>

        <About />

        <div className="grid-layout" id="deneyim">
          <Education />
          <Experience />
        </div>

        <div id="yetenekler">
          <div className="grid-layout">
            <Skills />
            <References />
          </div>
        </div>

        <div id="iletisim">
          <ContactForm />
        </div>

        <Footer />
      </main>

      <ChatWidget />
    </>
  );
}
