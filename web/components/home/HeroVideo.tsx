"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * The hero picture. Shows the 15 second film once its files exist in /public/video,
 * and the still photo until then. People who ask for reduced motion get the still.
 */
export function HeroVideo({ video }: { video?: { wide: string; tall: string; poster: string; captions?: string } }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      v.removeAttribute("autoplay");
    }
  }, []);

  if (!video)
    return (
      <figure className="hm-media">
        <Image src="/about-tyler.jpg" alt="Tyler Wise, founder of Wise AI" width={1000} height={1000} sizes="(max-width: 900px) 100vw, 46vw" priority />
        <figcaption>Tyler Wise, founder</figcaption>
      </figure>
    );

  return (
    <div>
    <figure className="hm-media">
      <video ref={ref} autoPlay muted loop playsInline preload="metadata" poster={video.poster} aria-label="A 21 second silent film: no two businesses are the same, so we build yours to fit, then we keep it running">
        <source src={video.tall} media="(max-width: 700px)" type="video/mp4" />
        <source src={video.wide} type="video/mp4" />
        {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
      </video>
    </figure>
      <small className="hm-credit">
        Skyline based on a photo by Nickwallen,{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Brisbane_City_Skyline.jpg" rel="noopener">Wikimedia Commons</a>,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener">CC BY-SA 4.0</a>, edited.
      </small>
    </div>
  );
}
