"use client";
import React from "react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { GlareCard } from "@/components/ui/glare-card";
import Link from "next/link";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 pt-36 relative w-full mx-auto flex  flex-col items-center justify-center">
       <BackgroundBeams />
    <GlareCard className="flex  flex-col items-center justify-center">
      <svg
        width="66"
        height="65"
        viewBox="0 0 66 65"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-white"
      >
        <path
          d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696"
          stroke="currentColor"
          strokeWidth="15"
          strokeMiterlimit="3.86874"
          strokeLinecap="round"
        />
      </svg>
      <p className="text-white font-bold text-xl mt-4">Contact Us On{" "} 
        <Link href={"/"} className="text-red-500">Click here</Link>
      </p>
    </GlareCard>
    </div>
  )
}

export default page