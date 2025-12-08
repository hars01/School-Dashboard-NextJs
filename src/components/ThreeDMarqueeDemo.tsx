"use client";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

export default function ThreeDMarqueeDemo() {
  const images = [
    "https://cdn1.prayagsamagam.com/media/2021/03/10174127/Prayagraj-wideview-prayagsamagam-u.png",
    "https://cdn1.prayagsamagam.com/media/2021/03/10174127/Prayagraj-wideview-prayagsamagam-u.jpg",
    "https://cdn1.prayagsamagam.com/media/2021/03/10174127/Prayagraj-wideview-prayagsamagam-u.jpg",
    "https://assets.aceternity.com/cloudinary_bkp/Tooltip_luwy44.png",
    "https://assets.aceternity.com/github-globe.png",
    "https://assets.aceternity.com/glare-card.png",
    "https://assets.aceternity.com/layout-grid.png",
    "https://assets.aceternity.com/flip-text.png",
    "https://assets.aceternity.com/hero-highlight.png",
    "https://cdn1.prayagsamagam.com/media/2021/03/10174127/Prayagraj-wideview-prayagsamagam-u.jpg",
    "https://assets.aceternity.com/placeholders-and-vanish-input.png",
    "https://assets.aceternity.com/shooting-stars-and-stars-background.png",
    "https://cdn1.prayagsamagam.com/media/2021/03/10174127/Prayagraj-wideview-prayagsamagam-u.jpg",
    "https://assets.aceternity.com/cloudinary_bkp/stars_sxle3d.png",
    "https://assets.aceternity.com/spotlight-new.webp",
    "https://assets.aceternity.com/cloudinary_bkp/Spotlight_ar5jpr.png",
    "https://assets.aceternity.com/cloudinary_bkp/Parallax_Scroll_pzlatw_anfkh7.png",
    "https://assets.aceternity.com/tabs.png",
    "https://cdn1.prayagsamagam.com/media/2021/03/10174127/Prayagraj-wideview-prayagsamagam-u.jpg",
    "https://assets.aceternity.com/cloudinary_bkp/typewriter-effect.png",
    "https://assets.aceternity.com/glowing-effect.webp",
    "https://assets.aceternity.com/hover-border-gradient.png",
    "https://assets.aceternity.com/cloudinary_bkp/Infinite_Moving_Cards_evhzur.png",
    "https://assets.aceternity.com/cloudinary_bkp/Lamp_hlq3ln.png",
    "https://assets.aceternity.com/macbook-scroll.png",
    "https://assets.aceternity.com/cloudinary_bkp/Meteors_fye3ys.png",
    "https://assets.aceternity.com/cloudinary_bkp/Moving_Border_yn78lv.png",
    "https://assets.aceternity.com/multi-step-loader.png",
    "https://assets.aceternity.com/vortex.png",
    "https://assets.aceternity.com/wobble-card.png",
    "https://assets.aceternity.com/world-map.webp",
  ];
  return (
    <div className="mx-auto my-1 max-w-7xl rounded-3xl bg-gray-950/5 p-2 ring-1 ring-neutral-700/10 dark:bg-neutral-800">
       <h2 className="text-6xl text-center text-amber-50 font-semibold tracking-wide uppercase">Visits</h2>
       <p className="text-xl text-center text-amber-100 font-serif tracking-wide uppercase">The places where we have been showcase our talents</p>
      <ThreeDMarquee images={images} />
    </div>
  );
}
