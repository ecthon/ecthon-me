import Image from "next/image";

const twinkleDots = [
  { left: "11%", top: "19%", delay: "0s", duration: "4.6s" },
  { left: "78%", top: "16%", delay: "1.8s", duration: "5.2s" },
  { left: "32%", top: "34%", delay: "3.1s", duration: "4.1s" },
  { left: "91%", top: "43%", delay: "0.9s", duration: "5.8s" },
  { left: "18%", top: "55%", delay: "2.5s", duration: "4.9s" },
  { left: "63%", top: "64%", delay: "4s", duration: "5.4s" },
  { left: "43%", top: "77%", delay: "1.2s", duration: "4.3s" },
  { left: "84%", top: "82%", delay: "3.6s", duration: "5.1s" },
];

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate flex w-full flex-1 flex-col items-center bg-[linear-gradient(to_bottom,transparent_62%,rgba(250,246,239,0.7)_82%,#faf6ef_100%),radial-gradient(circle,rgba(120,90,60,0.14)_1px,transparent_1px)] bg-[length:100%_100%,20px_20px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]"
      >
        {twinkleDots.map((dot) => (
          <span
            key={dot.left}
            style={{
              left: dot.left,
              top: dot.top,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
            className="dot-twinkle absolute size-0.5 rounded-full bg-stone-500 opacity-20"
          />
        ))}
      </div>
      <div className="relative z-10 flex w-full justify-center px-2 pb-4 pt-6 sm:pb-6 sm:pt-8">
        <h2
          id="home-hero-title"
          className="max-w-2xl text-center text-2xl font-semibold leading-tight tracking-tight text-stone-800 sm:text-3xl"
        >
          Building something somewhere in the world.
        </h2>
      </div>
      <div className="relative z-10 isolate flex min-h-[30vh] w-full flex-1 items-center justify-center before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:z-0 before:h-[82%] before:w-[88%] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-[radial-gradient(circle,rgba(217,119,87,0.35)_0%,rgba(217,119,87,0.22)_38%,rgba(217,119,87,0.10)_62%,transparent_82%)] before:blur-[14px] before:content-[''] sm:min-h-[35vh]">
        <Image
          src="/earth.png"
          alt="Ecthon"
          width={1536}
          height={1024}
          className="relative z-10 size-full object-contain illustration-float"
        />
      </div>
    </section>
  );
}
