import { useState } from "react";
import Footer from "./components/organisms/Footer";
import Header from "./components/organisms/Header";
import Hero from "./components/organisms/Hero";
import QuoteSection from "./quotes/components/QuoteSection";

export default function App() {
  const [showQuote, setShowQuote] = useState(false);

  const startQuote = () => {
    // If the section is already open, just bring it into view again.
    if (showQuote) document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
    setShowQuote(true);
  };

  return (
    <>
      <Header />
      <main>
        <Hero onStartQuote={startQuote} />
        {showQuote && <QuoteSection />}
      </main>
      <Footer />
    </>
  );
}