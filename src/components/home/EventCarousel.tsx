"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export interface EventPreview {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
}

export default function EventCarousel({
  title,
  events,
}: {
  title: string;
  events: EventPreview[];
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMoved, setIsMoved] = useState(false);

  const handleClick = (direction: "left" | "right") => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.8
        : scrollLeft + clientWidth * 0.8;
        
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-4 py-8 relative group">
      <h2 className="text-2xl font-bold ml-12 text-gray-200 transition-colors hover:text-white cursor-pointer inline-block">
        {title}
      </h2>

      <div className="group relative md:-ml-2">
        {/* Left Arrow */}
        <button 
          onClick={() => handleClick("left")}
          className={`absolute top-0 bottom-0 left-2 z-40 bg-black/60 w-12 hover:bg-black/90 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center -ml-2 rounded-r-xl ${!isMoved && "hidden md:hidden"}`}
        >
          <ChevronLeft className="h-10 w-10" />
        </button>

        {/* Carousel Row */}
        <div 
          ref={rowRef}
          className="flex items-center gap-4 overflow-x-scroll hide-scrollbar scroll-smooth px-12"
        >
          {events.map((event) => (
            <div 
              key={event.id}
              className="relative h-44 min-w-[300px] md:h-52 md:min-w-[350px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-30 shrink-0 group/card rounded-xl overflow-hidden shadow-xl"
            >
              <Image 
                src={event.image || "https://images.unsplash.com/photo-1540511546927-1f4581156543?q=80&w=600&auto=format"}
                alt={event.title}
                fill
                className="object-cover rounded-xl"
                sizes="(max-width: 768px) 300px, 350px"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div className="flex items-center justify-between mb-2">
                   <Link href={`/events/${event.id}`}>
                      <button className="bg-white rounded-full p-2 text-black hover:bg-gray-300 transition shadow-lg">
                        <Play fill="currentColor" size={20} />
                      </button>
                   </Link>
                   <span className="text-xs font-bold text-[#E50914] border border-[#E50914] px-2 py-0.5 rounded uppercase tracking-wider bg-black/50">
                     {event.category}
                   </span>
                </div>
                
                <h3 className="font-bold text-lg text-white line-clamp-1">{event.title}</h3>
                <p className="text-sm text-gray-400 mt-1 line-clamp-1">{event.date}</p>
                <Link 
                  href={`/events/${event.id}`} 
                  className="mt-3 text-sm font-semibold text-white/90 hover:text-white underline decoration-[#E50914] decoration-2 underline-offset-4"
                >
                  View Details & Register
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={() => handleClick("right")}
          className="absolute top-0 bottom-0 right-2 z-40 bg-black/60 w-12 hover:bg-black/90 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center -mr-2 rounded-l-xl"
        >
          <ChevronRight className="h-10 w-10" />
        </button>
      </div>
    </div>
  );
}
