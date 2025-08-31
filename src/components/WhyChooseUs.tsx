"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Dynamic Soundscapes",
    description: "Explore a new dimension of sound with our curated tracks. Each song is a journey, blending ethereal melodies with powerful bass to create an unforgettable sonic experience that captivates your senses and moves your soul."
  },
  {
    title: "The Producer's Toolkit",
    description: "Unlock your full creative potential with our extensive library of loops, samples, and presets. From vintage analog synths to modern drum kits, you'll find everything you need to build your next chart-topping hit."
  },
  {
    title: "Mastering the Mix",
    description: "Go from a raw recording to a polished track with our professional mixing and mastering guides. Learn industry-standard techniques to balance your levels, sculpt your tones, and achieve a professional, radio-ready sound."
  },
  {
    title: "Live Performance",
    description: "Take your music from the studio to the stage. Discover tips and tricks for engaging your audience, managing your gear, and delivering a flawless live performance that leaves a lasting impression."
  }
];
function WhyChooseUs() {
  return (
    <div>
        <StickyScroll content={musicSchoolContent}/>
    </div>
  )
}

export default WhyChooseUs