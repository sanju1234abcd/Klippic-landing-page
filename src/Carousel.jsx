import { useEffect, useRef, useState } from "react";

export default function Carousel() {
  const original = [
    {
      quote: "It's like having my three favorite apps merged into one perfect interface. The transition between audio and video is magic.",
      name: "Alex Rivera",
      role: "BETA TESTER",
      color: "bg-blue-600",
    },
    {
      quote: "Finally, a platform where text threads feel as engaging as the video feed. The community features are spot on.",
      name: "Sarah Chen",
      role: "CREATOR",
      color: "bg-orange-500",
    },
    {
      quote: "The design is incredibly clean. I love the outline style—it feels fresh compared to the flat design everywhere else.",
      name: "Mike Ross",
      role: "DEVELOPER",
      color: "bg-green-500",
    },
    {
      quote: "This app completely changed how I organize my tasks and connect with others.",
      name: "Lina Martinez",
      role: "PRODUCT MANAGER",
      color: "bg-purple-500",
    },
    {
      quote: "A seamless experience. The UI is beautiful and intuitive.",
      name: "James Lee",
      role: "DESIGNER",
      color: "bg-pink-500",
    },
    {
      quote: "I love how fast and responsive everything feels. Great job!",
      name: "Olivia Kim",
      role: "DEVELOPER",
      color: "bg-yellow-500",
    },
  ];

  const [visible, setVisible] = useState(3);
  
  // Responsive logic
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 550) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const items = [...original, ...original, ...original];
  const middle = original.length;
  const [index, setIndex] = useState(middle);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const trackRef = useRef(null);
  const cardWidth = 100 / visible;

  // Infinite loop logic
  useEffect(() => {
    const total = original.length;
    if (index >= middle + total) {
      setIsTransitioning(false);
      setIndex(index - total);
    } else if (index < middle) {
      setIsTransitioning(false);
      setIndex(index + total);
    } else {
      if (!isTransitioning) {
        requestAnimationFrame(() => setIsTransitioning(true));
      }
    }
  }, [index, middle, original.length, isTransitioning]);

  // Swipe support
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let startX = 0;

    const handleStart = (e) => { startX = e.touches[0].clientX; };
    const handleEnd = (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (diff > 40) setIndex((i) => i - 1);
      if (diff < -40) setIndex((i) => i + 1);
    };

    track.addEventListener("touchstart", handleStart, { passive: true });
    track.addEventListener("touchend", handleEnd);
    return () => {
      track.removeEventListener("touchstart", handleStart);
      track.removeEventListener("touchend", handleEnd);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center pt-6 select-none bg-gray-900 overflow-hidden">
      <div className="relative w-full max-w-6xl px-4 md:px-8">
        
        {/* TRACK */}
        <div
          ref={trackRef}
          className="flex"
          style={{
            transform: `translateX(-${index * cardWidth}%)`,
            transition: isTransitioning ? "transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="shrink-0 box-border px-2 md:px-3"
              style={{ width: `${cardWidth}%` }}
            >
              {/* Card Height and Design */}
              <div className="h-full bg-gray-800/50 border border-gray-700 backdrop-blur-sm rounded-2xl p-6 flex flex-col justify-between hover:border-gray-500 transition-colors duration-300 min-h-70">
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="flex items-center mt-6">
                  <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white font-bold shadow-lg`}>
                    {item.name[0]}
                  </div>
                  <div className="ml-3">
                    <p className="text-white font-semibold text-sm md:text-base">{item.name}</p>
                    <p className="text-gray-400 text-xs font-medium tracking-wide">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* NAV BUTTONS: 
          - Hidden on Mobile (< 768px)
          - Visible on Tablet (md): Positioned absolute left-2/right-2 (INSIDE the container)
          - Visible on Large Desktop (xl): Positioned absolute -left-12/-right-12 (OUTSIDE the container)
        */}
        <button
          onClick={() => setIndex((i) => i - 1)}
          className="hidden md:flex absolute top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 hover:scale-110 backdrop-blur-md text-white rounded-full w-12 h-12 items-center justify-center transition-all z-20 
          md:left-2 xl:-left-12"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        <button
          onClick={() => setIndex((i) => i + 1)}
          className="hidden md:flex absolute top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 hover:scale-110 backdrop-blur-md text-white rounded-full w-12 h-12 items-center justify-center transition-all z-20 
          md:right-2 xl:-right-12"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      {/* Mobile Dots */}
      <div className="flex gap-2 mt-3 md:mt-6 md:hidden">
         {original.map((_, i) => (
             <div 
               key={i} 
               className={`w-2 h-2 rounded-full transition-colors ${
                 (index % original.length) === i ? "bg-white" : "bg-gray-700"
               }`} 
             />
         ))}
      </div>
    </div>
  );
}