'use client'
import { useState, useEffect } from "react";
import { Roboto } from 'next/font/google';
import Link from "next/link";
import "./globals.css";

const roboto = Roboto({
  weight: ['400', '700'],      
  subsets: ['latin'],         
  display: 'swap',             
});

export default function Home() {
  const [text, setText] = useState<string>("");
  const helo = 'H ello, take a fun quiz! ';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < helo.length - 1) {
        setText((text) => text + helo[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <main>
   
        <div className="floating-shapes">
          <div className="shape shape1" />
          <div className="shape shape2" />
          <div className="shape shape3" />
          <div className="shape shape4" />
        </div>

        <div className="text-6xl font-bold text-center relative top-55 xl:text-8xl xl:top-[30vh]">
          <h1 className={roboto.className}>{text}</h1>
        </div>

        <div className="relative top-60 left-[35vw] w-40 h-15 bg-[#ff7a00] text-white rounded-2xl text-xl font-bold hover:bg-yellow-500 cursor-pointer sm:left-[35vw] md:left-[40vw] lg:left-[42vw] xl:left-[42vw] xl:top-[35vh] xl:w-60 xl:h-20">
          <Link href="/quiz" className="p-5 relative left-4 top-4 text-xl sm:left-4 sm:top-4 xl:text-4xl xl:left-5">
            Take quiz
          </Link>
        </div>
      </main>
    </>
  );
}
