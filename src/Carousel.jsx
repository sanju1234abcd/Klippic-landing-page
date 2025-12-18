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

  const visible = 3;

  // Tripled array for infinite loop
  const items = [...original, ...original, ...original];
  const middle = original.length;
  const [index, setIndex] = useState(middle);

  const trackRef = useRef(null);
  const cardWidth = 100 / visible;

  // ---- Infinite loop fix ----
  useEffect(() => {
    const total = original.length;
    const track = trackRef.current;
    if (!track) return;

    if (index >= middle + total) {
      track.style.transition = "none";
      setIndex(i => i - total);
      requestAnimationFrame(() => {
        track.style.transition = "transform 0.45s ease";
      });
    }

    if (index < middle) {
      track.style.transition = "none";
      setIndex(i => i + total);
      requestAnimationFrame(() => {
        track.style.transition = "transform 0.45s ease";
      });
    }
  }, [index]);

  // ---- Swipe support ----
  useEffect(() => {
    const track = trackRef.current;
    let startX = 0;

    const handleStart = (e) => { startX = e.touches[0].clientX; };
    const handleEnd = (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (diff > 50) setIndex(i => i - 1);
      if (diff < -50) setIndex(i => i + 1);
    };

    track.addEventListener("touchstart", handleStart);
    track.addEventListener("touchend", handleEnd);

    return () => {
      track.removeEventListener("touchstart", handleStart);
      track.removeEventListener("touchend", handleEnd);
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center py-10 select-none bg-gray-900">
      <div className="relative overflow-hidden w-[80%]">
        {/* TRACK */}
        <div
          ref={trackRef}
          className="flex gap-6 transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${(index - 1) * cardWidth}%)` }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="h-[35vh] w-[25vw] bg-gray-900 rounded-xl p-6 flex flex-col justify-between shrink-0"
            >
              <p className="text-gray-200 text-sm">{item.quote}</p>
              <div className="flex items-center mt-4">
                <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white font-bold`}>
                  {item.name[0]}
                </div>
                <div className="ml-3">
                  <p className="text-white font-semibold">{item.name}</p>
                  <p className="text-gray-400 text-xs">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* NAV BUTTONS */}
        <button
          onClick={() => setIndex(i => i - 1)}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 text-white rounded-full px-4 py-2"
        >
          ❮
        </button>

        <button
          onClick={() => setIndex(i => i + 1)}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white rounded-full px-4 py-2"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
