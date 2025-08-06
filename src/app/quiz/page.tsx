'use client'
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
     const [text, setText] = useState<string>("");
  const helo = 'W elcome to the Fun Quiz World!';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < helo.length - 1) {
        setText((text) => text + helo[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);
return(
    <>
    <main>
        <h1 className="text-5xl font-bold text-center relative top-[25vw] sm:top-[25vw] md:top-[20vw] lg:top-[15vw] lg:text-6xl xl:top-[10vw] xl:text-7xl"> {text}</h1>

        <div className="grid  grid-cols-1 relative left-[25vw] top-[40vw] gap-6 sm:top-[30vw] lg:grid-cols-2 lg:grid-rows-2 lg:left-[10vw] xl:top-[20vw] xl:gap-y-15 xl:gap-x-1 ">

         <div className="bg-[#ffe08a] w-[60vw]  rounded-xl shadow-lg lg:w-[35vw] xl:w-[30vw] xl:h-[12vh]">
  <Link href="/quiz/first" className="flex items-center gap-4 p-4 ">
    <Image src="/light-bulb-svgrepo-com.svg" alt="icon" width={50} height={50} />
    <span className="text-lg text-center font-semibold">Fun General Knowledge Quiz</span>
  </Link>
</div>


          <div className="bg-[#d2ebf9] w-[60vw]  rounded-xl shadow-lg lg:w-[35vw] xl:w-[30vw] xl:h-[12vh ">
        <Link href="/quiz/second" className="flex items-center gap-4 p-4">
          <Image src="brain-svgrepo-com.svg" alt="icon" width={50} height={50}/>
            <span className="text-lg font-semibold">Logic& Brain Teasers</span>
        </Link>
          </div>
          <div className="bg-[#c6f1d6] w-[60vw]  rounded-xl shadow-lg lg:w-[35vw] xl:w-[30vw] xl:h-[12vh">
        <Link href="/quiz/third" className="flex items-center gap-4 p-4">
          <Image src="book-svgrepo-com.svg" alt="icon" width={50} height={50}/>
            <span className="text-lg font-semibold">Vocabulary in Context </span>
        </Link>
          </div>
          <div className="bg-[#ffc9c9] w-[60vw]  rounded-xl shadow-lg lg:w-[35vw] xl:w-[30vw] xl:h-[12vh">
        <Link href="/quiz/fourth" className="flex items-center gap-4 p-4">
          <Image src="movie-svgrepo-com.svg" alt="icon" width={50} height={50}/>
            <span className="text-lg font-semibold">Movie & Pop Culture Trivia </span>
        </Link>
          </div>
        </div>
    </main>
    </>
)
}
