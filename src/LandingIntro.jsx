import { useEffect, useRef } from "react";
 import gsap from "gsap";
  export default function LandingIntro({ onFinish }) {
     const wrapperRef = useRef(null); 
     const textRef = useRef(null); 
     useEffect(() => { 
        const bars = gsap.utils.toArray(wrapperRef.current.querySelectorAll(".bar"));
         // Delay before animation (2 seconds)
          gsap.delayedCall(0, () => {
             // Entrance animation
              gsap.to(bars,
                 { opacity:1,
                    onComplete: () => {
                         setTimeout(() => {
                             // Exit animation
                             gsap.to(bars, {
                                 yPercent: -100, 
                                 stagger: 0.08, 
                                 duration: 0.6, 
                                 ease: "power3.inOut", 
                                 onComplete: onFinish, });
                                 }, 200);
                                  // slight pause before disappearing
                                 }, }); });
                                  const letters = textRef.current.querySelectorAll(".letter");
                                 gsap.set(letters, { opacity: 0, y: 10 });
                                 gsap.to(letters, {
                                    opacity: 1, 
                                    y: 0, 
                                    duration: 0.3, 
                                    stagger: 0.08, 
                                    ease: "power3.out", });
     }, []);
     const text = "KLIPPIC";
     return ( 
     <div className="fixed inset-0 z-9999 pointer-events-none">
      <div className="absolute inset-0 flex" ref={wrapperRef}>
         {[...Array(5)].map((_, i) => ( 
            <div key={i} className="bar flex-1 bg-black"></div> 
         ))} 
         <div className="absolute inset-0 flex items-center justify-center"> 
            <h1 ref={textRef} className="text-[8dvh] lg:text-[30dvh] pr-[15dvw] md:pr-0 text-white font-bold poppins-bold flex gap-1" > 
               {text.split("").map((char, i) => ( 
                  <span key={i} className="letter inline-block"> 
                  {char === " " ? "\u00A0" : char} </span> 
                  ))} 
            </h1> 
         </div>
      </div> 
     </div> ); }