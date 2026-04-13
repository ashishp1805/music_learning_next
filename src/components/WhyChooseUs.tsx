
"use client";
import React from "react";
import  {StickyScroll}  from "./ui/sticky-scroll-reveal";
import Image from "next/image";
import image from "./../../public/music.avif"
const content = [
  {
    title: "Music Lessons",
    description:
      "Learn together in real time with your teachers, fellow musicians, and enthusiasts. Collaborate on compositions, share ideas, and refine your skills. With our platform, you can streamline your music learning experience and enhance productivity.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Music Lessons
      </div>
    ),
  },
  {
    title: "Live Performance Sessions",
    description:
      "Experience live music sessions as they happen. With our platform, you can participate in real-time performances and workshops. No more confusion about the latest musical techniques. Embrace the simplicity of live music updates.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src={image}
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="live performance demo"
        />
      </div>
    ),
  },
  {
    title: "Music Composition Studio",
    description:
      "Create music with real-time updates and never worry about version control again. Our platform ensures that you're always working on the most recent compositions, eliminating the need for constant manual updates. Stay in sync, refine your musical vision, and maintain your creative flow without interruptions.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        Music Composition Studio
      </div>
    ),
  },
  {
    title: "Instrumental Workshops",
    description:
      "Participate in real-time workshops and refine your musical skills. Our platform ensures you're always engaged with the latest techniques, eliminating the need for constant manual updates. Stay inspired, aligned with your musical goals, and maintain your creative momentum.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Instrumental Workshops
      </div>
    ),
  },
];

const WhyChooseUs = () => {
  return (
    <div>
        <StickyScroll content={content}/>
    </div>
  )
}

export default WhyChooseUs