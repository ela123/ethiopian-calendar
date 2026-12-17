import { useRef } from "react";
import Header from "./Header";
import Home from "./Home";
import History from "./History";
import Calendar from "./Calendar";
import Historynew from "./Historynew";
import Footer from "./Footer";

function HomePage() {
  const homeRef = useRef(null);
  const historyRef = useRef(null);
  const calendarRef = useRef(null);
  const historynewRef = useRef(null);

  const scrollToSection = {
    home: () => homeRef.current?.scrollIntoView({ behavior: "smooth" }),
    history: () => historyRef.current?.scrollIntoView({ behavior: "smooth" }),
    calendar: () => calendarRef.current?.scrollIntoView({ behavior: "smooth" }),
    historynew: () => historynewRef.current?.scrollIntoView({ behavior: "smooth" }),
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-950 text-stone-100">
      <Header scrollToSection={scrollToSection} />

      <main className="flex-1">
        <section ref={homeRef}><Home /></section>
        <section ref={historyRef}><History /></section>
        <section ref={calendarRef}><Calendar /></section>
        <section ref={historynewRef}><Historynew /></section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
