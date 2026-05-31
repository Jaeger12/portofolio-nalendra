"use client"

import Navbar from './components/Navbar'
import Contact from './components/Contact'
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

import { useEffect, useState } from "react";
import SequenceLanding from './components/SequenceLanding'

export default function Page() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 4000); // sama dengan durasi loading

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!isLoaded && <Preloader />}

      {isLoaded && (
        <main>
          <Navbar />
          <SequenceLanding />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}
