"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";

const START_AT = 30;

/** Rounded pill in the corner that plays "Angels" by Khalid on a loop, starting 30 seconds in. */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) return audio.pause();
    if (audio.currentTime < START_AT) audio.currentTime = START_AT;
    audio.play().catch(console.error);
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? "Pause Angels by Khalid" : "Play Angels by Khalid"}
      className="group fixed bottom-5 right-5 z-50 flex w-[250px] items-center gap-3 rounded-full border border-transparent bg-neutral-900/90 py-2 pl-2 pr-2 text-left shadow-lg shadow-black/50 backdrop-blur transition hover:bg-neutral-800/90"
    >
      <Image
        src="/angels.png"
        alt=""
        width={80}
        height={80}
        className={`h-10 w-10 shrink-0 rounded-full object-cover ${playing ? "animate-[spin_6s_linear_infinite]" : ""}`}
      />

      <span className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="text-sm font-medium text-white">
          Angels <span className="font-normal text-neutral-500">· Khalid</span>
        </span>
        <span className="mt-0.5 flex items-center gap-2 text-xs text-neutral-400">
          Meanwhile hear this!
          <span className="flex h-3 w-[14px] items-end gap-[2px]" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`w-[2px] rounded-full ${playing ? "eq-bar bg-amber-400" : "h-[3px] bg-neutral-600"}`}
                style={playing ? { animationDelay: `${i * 0.15}s` } : undefined}
              />
            ))}
          </span>
        </span>
      </span>

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black transition group-hover:scale-105">
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
      </span>

      <audio
        ref={audioRef}
        src="/angels.mp3"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </button>
  );
}
