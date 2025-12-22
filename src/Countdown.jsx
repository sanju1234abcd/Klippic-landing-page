import { useEffect, useState } from "react";

export default function Countdown({ targetDate }) {
  const [time, setTime] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      setTime({
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
        minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
        seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-4 text-white">
      <TimeBox value={time.days} label="DAYS" />
      <Colon />
      <TimeBox value={time.hours} label="HOURS" />
      <Colon />
      <TimeBox value={time.minutes} label="MINS" />
      <Colon blue />
      <TimeBox value={time.seconds} label="SECS" blue />
    </div>
  );
}

function TimeBox({ value, label, blue }) {
  return (
    <div className="flex flex-col items-center">
      <div className={`relative w-10 md:w-16 h-10 md:h-16 flex items-center justify-center text-2xl font-bold`}>

        {/* FULL BOTTOM BORDER (with rounded BR corner) */}
        <span
          className="
            absolute bottom-0 left-0 
            w-full border-b-2 border-white 
            rounded-br-2xl
          "
        ></span>

        {/* FULL RIGHT BORDER (with rounded BR corner) */}
        <span
          className="
            absolute right-0 top-0 
            h-full border-r-2 border-white 
            rounded-br-2xl
          "
        ></span>

        {/* NUMBER */}
        <span className={`poppins-bold ${blue ? "text-blue-400" : "text-white"}`}>
          {value}
        </span>

      </div>

      <span
        className={`mt-1 text-xs tracking-wider poppins-bold ${
          blue ? "text-blue-400" : "text-gray-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}


function Colon({ blue }) {
  return (
    <span
      className={`text-3xl font-bold mb-6 ${
        blue ? "text-blue-400" : "text-white"
      }`}
    >
      :
    </span>
  );
}
