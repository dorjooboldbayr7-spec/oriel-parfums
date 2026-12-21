import { useEffect, useRef } from "react";

const scenes = [
  { file: "scene-01", title: "The door is open after dark.", body: "Oriel is a small perfume house. Six scents, each poured and numbered by hand." },
  { file: "scene-02", title: "Leave the street outside.", body: "Black lacquer, smoked glass and one rose light lead you to the back of the room." },
  { file: "scene-03", title: "Six bottles. Choose one.", body: "Every bottle has its own price, notes and story. Open one on the shelf below." },
];

/** Three clips cut from one take. Scrolling moves each clip's time forward and back. */
export function ScrollFilm() {
  return (
    <div id="street">
      {scenes.map((scene) => (
        <Scene key={scene.file} {...scene} />
      ))}
    </div>
  );
}

function Scene({ file, title, body }: (typeof scenes)[number]) {
  const box = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = box.current!;
    const clip = video.current!;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!clip.duration) return;
      const room = el.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room));
      clip.currentTime = progress * (clip.duration - 0.05);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    clip.addEventListener("loadedmetadata", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clip.removeEventListener("loadedmetadata", update);
    };
  }, []);

  const mobile = window.matchMedia("(max-width: 700px)").matches ? "-mobile" : "";
  const src = `./assets/world/${file}${mobile}`;
  return (
    <section className="film" ref={box}>
      <div className="film__stage">
        <video ref={video} src={`${src}.mp4`} poster={`${src}-poster.jpg`} muted playsInline preload="auto" />
        <div className="film__text">
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
      </div>
    </section>
  );
}
