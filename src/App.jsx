import './App.css'
import { useEffect, useState } from 'react'
import LandingIntro from './LandingIntro'
import vid from "./assets/videoplayback.mp4"
import slide4img from "./assets/klippic-video-image.png"
import imsrc from "./assets/klipppic-mock-img.png"
import gsap from 'gsap';
import Countdown from './Countdown';
import {FaArrowRight, FaCheck, FaClock, FaDiscord, FaHeadphones, FaInfinity,  FaInstagram,  FaLinkedin,  FaPause,  FaRocket,  FaSpotify, FaStepBackward, FaStepForward, FaTwitch, FaTwitter, FaVideo, FaYoutube} from "react-icons/fa";
import { MdEqualizer } from "react-icons/md"
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Carousel from './Carousel'

gsap.registerPlugin(ScrollTrigger)

function App() {

  const [showIntro, setShowIntro] = useState(true);
  const [email,setEmail] = useState("");

  const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text1");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("h1, p, span");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 40%",
      end: "top 20%",
      scrub : 5
    },
  });
}, [showIntro]); // runs when showIntro changes

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text2");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("h1, p, .slide2-content");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 70%",
      end: "top 30%",
      scrub : 5,
    },
  });
}, [showIntro]);

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text3");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("h1,p,div");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 70%",
      end: "top 30%",
      scrub : 5,
    },
  });
}, [showIntro]);

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text4");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("h1,p,div");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 70%",
      end: "top 30%",
      scrub : 5,
    },
  });
}, [showIntro]);

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text5");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("h1,p,div");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 70%",
      end: "top 30%",
      scrub : 5,
    },
  });
}, [showIntro]);

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text6");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("#sl6h1,sl6p");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 70%",
      end: "top 30%",
      scrub : 5,
    },
  });
}, [showIntro]);

  useEffect(() => {
  if (showIntro) return; // skip if intro is still showing

  const textContainer = document.querySelector(".text7");
  if (!textContainer) return;

  const elements = textContainer.querySelectorAll("h1,p");

  gsap.from(elements, {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: textContainer,
      start: "top 70%",
      end: "top 30%",
      scrub : 5,
    },
  });
}, [showIntro]);

  useEffect(()=>{
    const slides = document.querySelectorAll(".slide");

    slides.forEach((slide,index)=>{
      gsap.to(slide,{
        scale:0.95,
        y:10,
        duration : 0.4,
        scrollTrigger : {
          trigger : slide,
          start : "top 2%",
          end : "top 0%",
          scrub : 2
        }
      })
    })
  },[showIntro])


  return (
    <div className={`bg-black ${window.innerWidth < 768 ? "w-screen overflow-hidden" : ""}`}>
      {showIntro && (
        <LandingIntro onFinish={() => setShowIntro(false)} />
      )}

      <video 
        src={vid} 
        className="h-screen w-screen object-fill z-0 opacity-65" 
        autoPlay 
        loop 
        muted
      ></video>

      {!showIntro && (
        <div>
          {/* Slide 1 */}
          <div className="slide h-screen w-screen rounded-xl bg-slate-900 sticky top-1 z-10 md:flex md:items-center md:justify-center pl-5">
            <div className="text1 w-full md:w-[55%] h-full pt-[9dvh] md:pt-[15dvh] pl-[5dvh]">
               <h1 className='text-[6dvh] md:text-7xl text-white poppins-bold'>Watch.Listen.</h1>
               <h1 className='text-[6dvh] md:text-7xl text-blue-500 poppins-bold underline decoration-gray-200'>Discuss.</h1>
               <p className="text-gray-300 w-[80%] md:w-[68%] text-xs md:text-base poppins-regular pt-4">
                The upcoming super-app combining short-form video, immersive audio and dynamic text communities.
               <span className="bg-blue-600/30 rounded">Currently in development</span>
               </p>
               <p className="poppins-regular text-gray-300 mt-[4vh] text-xs md:text-base">
                 Join waitlist for early access &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 
                 <span className='poppins-bold text-white'> Learn more</span>
               </p>
               <p className="flex items-center gap-4 text-gray-300 mt-5 mb-5 md:mb-3 text-sm md:text-base">
                 <FaClock size={20} className='text-blue-400'/> coming soon
               </p>
               <Countdown targetDate={new Date("2026-01-01T00:00:00").getTime()} />
            </div>
            <div className="img w-[45%] h-full">
              <img src={imsrc} alt="" className='size-full object-fill' />
            </div>
          </div>

          {/* Slide 2 */}
          <div className="slide text2 h-screen w-screen flex flex-col items-center rounded-xl sticky top-0 bg-slate-900 z-20 pt-8">
            <h1 className="text-white text-center poppins-bold text-2xl w-[80%] md:w-full md:text-3xl">Why Choose One When You Can Have All Three?</h1>
            <p className="text-gray-300 w-[80%] md:w-[60%] text-center text-xs md:text-base mt-3">Users no longer need to switch between three different apps. Experience the convergence of video, audio and text in one central hub.</p>
            <div className="slide2-content w-[60%] pt-10 md:pt-30 md:flex md:items-center md:justify-center md:gap-15">
              <div className="sl2cont1 flex md:flex-col justify-center gap-3 mb-3 md:mb-0">
                <div className="sl2cont1a flex items-center gap-5">
                  <div className="bg-gray-600 h-10 w-10 flex items-center justify-center rounded-md">
                    <FaYoutube size={20} className="text-gray-400" />
                  </div>
                  <span className="text-gray-300 poppins-regular text-sm hidden md:inline">Video app</span>
                </div>
                <div className="sl2cont1b flex items-center gap-5">
                  <div className="bg-gray-600 h-10 w-10 flex items-center justify-center rounded-md">
                    <FaSpotify size={20} className="text-gray-400" />
                  </div>
                  <span className="text-gray-300 poppins-regular text-sm hidden md:inline">Podcast App</span>
                </div>
                <div className="sl2cont1c flex items-center gap-5">
                  <div className="bg-gray-600 h-10 w-10 flex items-center justify-center rounded-md">
                    <FaTwitch size={20} className="text-gray-400" />
                  </div>
                  <span className="text-gray-300 poppins-regular text-sm hidden md:inline">Chat App</span>
                </div>
              </div>
              <div className="sl2cont2 flex justify-center mb-3 md:mb-0">
                <FaArrowRight size={50} className="text-white rotate-90 md:rotate-0" />
              </div>
              <div className="sl2cont3 flex justify-center">
                <div className="h-50 w-50 bg-blue-600 flex flex-col items-center pt-16 rounded-md">
                  <FaInfinity size={35} className="text-gray-100 mb-3" />
                  <h1 className='text-gray-100 text-xl poppins-bold'>SUPER APP</h1>
                  <p className="text-gray-300 text-[10px] poppins-light">One Account. Infinite content.</p>
                </div>
              </div>

            </div>
          </div>
          {/* Slide 3 */}
          <div className="slide h-screen w-screen md:flex md:items-center md:justify-center rounded-xl bg-slate-900 sticky top-0 z-30">
            <div className="text3 h-full w-full md:w-[55%] pt-10 md:pt-35 pl-10">
              <div className="sl3audio h-7 w-20 bg-orange-400/10 rounded-full border border-orange-700 flex items-center justify-center gap-2">
              <FaHeadphones size={12} className="text-orange-400" />
              <span className="text-orange-400 poppins-regular text-xs">Audio</span>
              </div>
              <h1 className="text-gray-100 text-4xl md:text-6xl poppins-bold mt-2">Immersive Audio Experiences</h1>
              <p className="text-gray-400 popppins-semibold text-md md:text-lg w-[90%] mt-4">Your hub for listening. Dive into serialized audio stories, podcasts, music playlists and audio-first creator content.</p>
              <div className="sl3audio-info mt-15 md:mt-10 md:pl-8 flex items-center gap-20">
                <div className="sl3audio-info1">
                  <span className='text-xl text-orange-600 poppins-bold'>50K+</span>
                  <div className="text-xs text-gray-300 poppins-regular mt-1">PODCASTS</div>
                </div>
                <div className="sl3audio-info2">
                  <span className='text-xl text-orange-600 poppins-bold'>HQ</span>
                  <div className="text-xs text-gray-300 poppins-regular mt-1">LOSELESS</div>
                </div>
              </div>
            </div>
            <div className="audio h-full w-[45%] pt-20 pl-18">
              <div className="audio-symbol-container h-[60%] w-[60%] bg-orange-400/12 rounded-md flex items-center justify-center">
                <MdEqualizer size={50} className="text-orange-400" />
              </div>
              <div className="h-3 w-[45%] bg-gray-300 mt-3"></div>
              <div className="h-2 w-[25%] bg-gray-500 mt-2"></div>
              <div className="h-0.75 w-[60%] flex fitems-center bg-gray-400 rounded-md mt-5">
                <div className="h-0.75 w-[35%] bg-orange-600 rounded-md"></div>
              </div>
              <div className="music-player-lookalike w-[60%] flex items-center justify-between pl-2 pb-2 mt-2">
                <FaStepBackward size={20} className="text-white" />
                <div className="h-10 w-10 rounded-full bg-orange-500 flex items-center justify-center">
                  <FaPause size={20} className="text-white" />
                </div>
                <FaStepForward size={20} className="text-white" />
              </div>
            </div>
          </div>
          {/* Slide 4 */}
          <div className="slide h-screen w-screen flex items-center justify-center rounded-xl bg-slate-800 sticky top-0 z-40">
            <div className="hidden md:inline slide4-image h-full w-[45%]">
              <img src={slide4img} alt="" className='size-full object-contain'/>
            </div>
            <div className="text4 h-full w-full md:w-[55%] pt-15 md:pt-35 pl-10">
              <div className="sl4video h-7 w-20 bg-blue-400/10 rounded-full border border-blue-700 flex items-center justify-center gap-2">
              <FaVideo size={12} className="text-blue-400" />
              <span className="text-blue-400 poppins-regular text-xs">VIDEO</span>
              </div>
              <h1 className="text-gray-100 text-4xl md:text-6xl poppins-bold mt-2">Infinite Video Scroll</h1>
              <p className="text-gray-400 popppins-semibold text-sm md:text-lg w-[90%] md:w-[70%] mt-4">Quick, engaging short format video. Discover trends, creators and entertainment in a seamless vertical feed, similar to Reels and Shorts.</p>
              <div className="list flex items-center gap-3 mt-3">
                <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                  <FaCheck size={15} className="text-slate-900" />
                </div>
                <span className="text-gray-100 text-sm poppins-bold">AI-Curated Feed</span>
              </div>
              <div className="list flex items-center gap-3 mt-3">
                <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                  <FaCheck size={15} className="text-slate-900" />
                </div>
                <span className="text-gray-100 text-sm poppins-bold">One-Tap Creation</span>
              </div>
              <div className="list flex items-center gap-3 mt-3">
                <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                  <FaCheck size={15} className="text-slate-900" />
                </div>
                <span className="text-gray-100 text-sm poppins-bold">Monetization Ready</span>
              </div>
            </div>
          </div>
          {/* Slide 5 */}
          <div className="slide h-screen w-screen flex itmes-center justify-center rounded-xl bg-slate-900 sticky top-0 z-50">
            <div className="hidden md:inline slide5-image h-full w-[45%]">
              <img src={slide4img} alt="" className='size-full object-contain'/>
            </div>
            <div className="text5 h-full w-full md:w-[55%] pt-15 pl-10">
              <div className="sl5chat h-7 w-20 bg-green-400/10 rounded-full border border-green-700 flex items-center justify-center gap-2">
              <FaDiscord size={12} className="text-green-400" />
              <span className="text-green-400 poppins-regular text-xs">TEXT</span>
              </div>
              <h1 className="text-gray-100 text-4xl md:text-6xl poppins-bold mt-2">Text-Based Communities</h1>
              <p className="text-gray-400 popppins-semibold text-xs md:text-lg w-[90%] md:w-[70%] mt-4 mb-10 md:mb-0">Join the public Conversation. Dive into threaded discussions and community debates. Think of it as a public town square, like popular social feeds, built for open exchange. not just private messaging.</p>
              <div className="flex itmes-center">
              <div className="point-container1 mt-5 mr-30">
                <div className="flex items-center gap-2 mb-5">
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  <span className="text-sm poppins-semibold text-gray-200">Real-time</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  <span className="text-sm poppins-semibold text-gray-200">Polls</span>
                </div>
              </div>
              <div className="point-container2 mt-5">
                <div className="flex items-center gap-2 mb-5">
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  <span className="text-sm poppins-semibold text-gray-200">Threads</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  <span className="text-sm poppins-semibold text-gray-200">AMAs</span>
                </div>
              </div>
              </div>
            </div>
          </div>
          {/* Slide 6 */}
          <div className="slide h-screen text6 w-screen rounded-xl bg-slate-900 sticky top-0 z-60 pt-7 md:pt-30">
            <h1 id='sl6h1' className="text-4xl md:text-5xl text-center text-gray-100 poppins-bold">
              Build With The Community
            </h1>
            <p id='sl6p' className="text-sm md:text-base w-[85%] md:w-full mx-auto text-gray-300 poppins-regular text-center mt-6 mb-10">
              See what our early beta testers are saying about the super app experience.
            </p>
            <Carousel/>
          </div>
          {/* Slide 7 */}
          <div className="text7 h-screen text6 w-screen rounded-xl bg-slate-900 sticky top-0 z-70 pt-15">
            <div className="h-10 w-10 mx-auto rounded-full flex items-center justify-center bg-gray-600">
              <FaRocket size={20} className="text-white" />
            </div>
            <h1 className="text-2xl w-[85%] md:w-full mx-auto md:text-5xl text-center text-gray-100 poppins-bold mt-8">Ready to Experience the Super App?</h1>
            <p className="text-gray-300 text-xs sm:text-sm md:text-lg text-center poppins-regular w-[80%] md:w-[50%] mx-auto mt-4">We are currently in active developement. Spots are limited for our first beta release.</p>
            <div className="email-receive flex items-center justify-center gap-5 mt-10">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="border border-gray-400 text-md text-gray-300 poppins-medium h-[8dvh] md:h-fit w-[50%] md:w-[35%] outline-none py-3 px-5 rounded-md"/>
              <button onClick={()=>{console.log(email)}} disabled={!emailRegex.test(email)} className={`text-gray-300 text-sm md:text-base poppins-medium cursor-pointer hover:opacity-80 active:scale-90 active:opacity-80 transition duration-100 ease-in-out ${emailRegex.test(email) ? "bg-gray-600" : ""} p-1 rounded-md`}>Join waitlist</button>
            </div>
            <div className="socials flex items-center justify-center gap-5 mt-20 mb-15">
              <FaTwitter size={25} className="text-gray-400 cursor-pointer hover:opacity-80" />
              <FaInstagram size={25} className="text-gray-400 cursor-pointer hover:opacity-80" />
              <FaLinkedin size={25} className="text-gray-400 cursor-pointer hover:opacity-80" />
            </div>
            <p className="text-md text-gray-500 text-center poppins-medium">
              @ 2023 Super App Inc. All rights reserved.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
