import Hero from "./components/Hero";
import Middle from "./components/Middle";
import Agenda from "./components/Agenda";
import Speakers from "./components/Speakers";
import Explore from "./components/Explore";
import Last from "./components/Last";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Middle/>
      <Explore />
      <Speakers />
      <Last/>
      <Agenda />
      <Footer />
    </>
  );
}
