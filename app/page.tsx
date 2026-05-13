import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import EventContents from "./components/EventContents";
import Services from "./components/Services";
import FeaturedIn from "./components/FeaturedIn";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
import InstagramFloat from "./components/InstagramFloat";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Gallery />
        <EventContents />
        <Services />
        <FeaturedIn />
        <AboutUs />
      </main>
      <InstagramFloat />
      <Footer />
    </>
  );
}
