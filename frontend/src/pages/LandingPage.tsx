import { useState } from "react";
import BookingSection from "../appointments/components/BookingSection";
import Footer from "../components/organisms/Footer";
import Header from "../components/organisms/Header";
import Hero from "../components/organisms/Hero";
import QuoteSection from "../quotes/components/QuoteSection";
import type { SavedQuote } from "../quotes/types/Quote";

export default function LandingPage() {
  const [showQuote, setShowQuote] = useState(false);
  const [savedQuote, setSavedQuote] = useState<SavedQuote | null>(null);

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
        {showQuote && <QuoteSection onSaved={setSavedQuote} />}
        {savedQuote && <BookingSection quote={savedQuote} />}
      </main>
      <Footer />
    </>
  );
}