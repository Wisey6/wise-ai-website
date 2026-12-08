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
    <figure className="hm-media">
      <video ref={ref} autoPlay muted loop playsInline preload="metadata" poster={video.poster} aria-label="A 15 second silent film: we sit down with you, build what does the work, and you wake up to it done">
        <source src={video.tall} media="(max-width: 700px)" type="video/mp4" />
        <source src={video.wide} type="video/mp4" />
        {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
      </video>
    </figure>
  );
}
