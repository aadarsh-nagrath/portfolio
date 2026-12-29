import createGlobe from "cobe";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { places } from "@/data/places";
import { assetUrl } from "@/lib/assets";
import { useTheme, type Theme } from "@/lib/theme";

type Color = [number, number, number];

const palettes: Record<Theme, { surface: Color; land: Color; edge: string }> = {
  dark: { surface: [0.04, 0.04, 0.04], land: [1, 1, 1], edge: "oklch(1 0 0 / 14%)" },
  light: { surface: [0.98, 0.98, 0.98], land: [0.45, 0.45, 0.45], edge: "oklch(0 0 0 / 14%)" },
};
const markerColor: Color = [0.28, 0.62, 0.92];
const tilt = 0.2;
const radians = Math.PI / 180;

/** Places with a photo, skipping any too close to one already picked to stay readable. */
const polaroids = places
  .filter((place) => assetUrl(`places/${place.slug}`))
  .reduce<typeof places>((picked, place) => {
    const crowded = picked.some(
      (other) =>
        Math.hypot(
          other.location[0] - place.location[0],
          (other.location[1] - place.location[1]) * Math.cos(place.location[0] * radians),
        ) < 4.5,
    );
    return crowded ? picked : [...picked, place];
  }, []);

/** Position of a place on the globe, from 0 to 1 across the canvas. Mirrors cobe's own math. */
function project([lat, lng]: [number, number], phi: number) {
  const y = Math.sin(lat * radians);
  const x0 = Math.cos(lat * radians) * Math.cos(lng * radians);
  const z0 = -Math.cos(lat * radians) * Math.sin(lng * radians);
  const x = Math.cos(phi) * x0 + Math.sin(phi) * z0;
  const z = Math.cos(phi) * z0 - Math.sin(phi) * x0;
  return {
    x: (1 + 0.8 * x) / 2,
    y: (1 - 0.8 * (Math.cos(tilt) * y - Math.sin(tilt) * z)) / 2,
    depth: Math.sin(tilt) * y + Math.cos(tilt) * z,
  };
}

/** Longitude that starts in the middle of the globe. */
const startLongitude = 10;

export default function Globe() {
  const { theme } = useTheme();
  const stage = useRef<HTMLDivElement>(null);
  const photos = useRef<(HTMLElement | null)[]>([]);
  const phi = useRef(1.5 * Math.PI - startLongitude * radians);
  const dragFrom = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    const host = stage.current;
    if (!host) return;
    // cobe moves its canvas inside the page, so React must not own that element.
    const mount = document.createElement("div");
    mount.style.cssText = "position:absolute;inset:0";
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%";
    mount.append(canvas);
    host.prepend(mount);

    const palette = palettes[theme];
    canvas.style.filter = `drop-shadow(0 0 1px ${palette.edge}) drop-shadow(0 0 14px ${palette.edge})`;
    let size = host.offsetWidth;
    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio, 2),
      width: size,
      height: size,
      phi: phi.current,
      theta: tilt,
      dark: 1,
      diffuse: 1,
      shading: 0,
      mapSamples: 26000,
      mapBrightness: 2,
      mapFade: 0.5,
      baseColor: palette.surface,
      mapColor: palette.land,
      markerColor,
      glowColor: palette.surface,
      markers: places.map((place) => ({ location: place.location, size: 0.014 })),
    });

    let frame = 0;
    let previous = performance.now();
    const draw = (now: number) => {
      if (!pausedRef.current && dragFrom.current === null) {
        phi.current += Math.min(now - previous, 50) * 0.00004;
      }
      previous = now;
      globe.update({ phi: phi.current });
      polaroids.forEach((place, index) => {
        const photo = photos.current[index];
        if (!photo) return;
        const point = project(place.location, phi.current);
        photo.style.left = `${point.x * 100}%`;
        photo.style.top = `${point.y * 100}%`;
        photo.style.zIndex = String(Math.round(point.depth * 100) + 100);
        photo.style.opacity = point.depth > 0.3 ? "1" : "0";
        photo.style.scale = point.depth > 0.3 ? "1" : "0.8";
      });
      frame = requestAnimationFrame(draw);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) {
        previous = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    visibility.observe(host);
    const resize = new ResizeObserver(() => {
      if (host.offsetWidth === size) return;
      size = host.offsetWidth;
      globe.update({ width: size, height: size });
    });
    resize.observe(host);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      globe.destroy();
      mount.remove();
    };
  }, [theme]);

  return (
    <>
      <div
        className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(event) => {
          dragFrom.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (dragFrom.current === null) return;
          phi.current += (event.clientX - dragFrom.current) / 300;
          dragFrom.current = event.clientX;
        }}
        onPointerUp={() => (dragFrom.current = null)}
        onPointerCancel={() => (dragFrom.current = null)}
      >
        <div
          ref={stage}
          aria-hidden="true"
          className="absolute top-[97%] left-3/4 aspect-square w-[176%] -translate-1/2 select-none"
        >
          {polaroids.map((place, index) => (
            <figure
              key={place.slug}
              ref={(element) => {
                photos.current[index] = element;
              }}
              className="absolute w-16 rounded-[1px] p-1 pb-0 opacity-0 polaroid transition-[opacity,scale] duration-300"
              style={{ translate: "-50% -108%", rotate: `${((index * 37) % 15) - 7}deg` }}
            >
              <img
                src={assetUrl(`places/${place.slug}`)}
                alt=""
                width={56}
                height={52}
                loading="lazy"
                draggable={false}
                className="h-13 w-full bg-muted object-cover"
              />
              <figcaption className="truncate py-0.5 text-center text-[8px] font-medium">
                {place.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Rotate globe" : "Pause globe"}
        className="absolute bottom-3 left-3 grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        {paused ? (
          <Play className="size-3 fill-current" />
        ) : (
          <Pause className="size-3 fill-current stroke-0" />
        )}
      </button>
    </>
  );
}
