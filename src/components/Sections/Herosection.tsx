import { MorphingText } from "../ui/liquid-text";
import { VerticalCutReveal } from "../ui/vertical-cut-reveal"

const texts = [
  "Learning",
  "Coding",
  "Building",
  "Designing"
];

export function Herosection() {
  return (
    <>
      <main className="relative w-full h-svh overflow-hidden bg-[#FDFDFD] dark:bg-[#111] text-black dark:text-white">
        <div className="top-[20%] sm:top-1/4 left-1/2 z-10 absolute font-extrabold text-black dark:text-white text-4xl sm:text-3xl md:text-5xl lg:text-6xl text-center tracking-tighter -translate-x-1/2 -translate-y-1/2 w-[90vw] sm:w-auto px-2 sm:px-0">
          <VerticalCutReveal
            splitBy="characters"
            staggerDuration={0.025}
            staggerFrom="first"
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 21,
            }}
          >
            {`NAMASTE 🙏🏻, WORLD!`}
          </VerticalCutReveal>
          <VerticalCutReveal
            splitBy="characters"
            staggerDuration={0.025}
            staggerFrom="last"
            reverse={true}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 21,
              delay: 0.5,
            }}
          >
            {`🌤️ IT 'S   RAJDEEP`}
          </VerticalCutReveal>

          <VerticalCutReveal
            splitBy="characters"
            staggerDuration={0.025}
            staggerFrom="center"
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 21,
              delay: 1.1,
            }}
          >
            {`I   LOVE  🫶🏻  ⇘`}
          </VerticalCutReveal>
        </div>
        <MorphingText
          texts={texts}
          className="top-[45%] sm:top-1/2 left-1/2 z-10 absolute font-extrabold text-black dark:text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-center tracking-tighter -translate-x-1/2 -translate-y-1/2 w-[90vw] sm:w-auto"
        />
        <div className="top-[82%] sm:top-[88%] left-1/2 z-10 absolute font-extrabold text-black dark:text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-center tracking-tighter -translate-x-1/2 -translate-y-1/2">
          <VerticalCutReveal
            splitBy="characters"
            staggerDuration={0.025}
            staggerFrom="random"
            loop={true}
            loopDelay={1500}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
          >
            {`PULL UP ^`}
          </VerticalCutReveal>
        </div>

      </main>
    </>
  );
}

export default Herosection;
