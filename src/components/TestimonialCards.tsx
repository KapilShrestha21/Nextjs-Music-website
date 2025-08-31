'use client'

import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { cn } from "@/utils/cn";

const musicSchoolTestimonials = [
  {
    quote: "The only truth is music.",
    name: "Jack Kerouac",
    title: "Musical Truths"
  },
  {
    quote: "Where words fail, music speaks.",
    name: "Hans Christian Andersen",
    title: "The Silent Dialogue"
  },
  {
    quote: "Music is the language of the spirit. It opens the secret of life bringing peace, abolishing strife.",
    name: "Kahlil Gibran",
    title: "A Harmonious Spirit"
  },
  {
    quote: "Without music, life would be a mistake.",
    name: "Friedrich Nietzsche",
    title: "The Soundtrack of Life"
  }
];

function MusicSchoolTestimonial() {
  return (
   <div className="h-[40rem] w-full dark:bg-black dark:bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden">
    <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
        <h2 className="text-3xl font-bold text-center mb-8 z-10">Hear our Harmony: Voices of success</h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-6xl">
            <InfiniteMovingCards
                items={musicSchoolTestimonials}
                direction="right"
                speed="slow"
      />
            </div>
        </div>
    </div>
  )
}

export default MusicSchoolTestimonial