import Image from "next/image";

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="flex w-full flex-1 flex-col items-center"
    >
      <div className="flex w-full justify-center px-2 pb-4 pt-6 sm:pb-6 sm:pt-8">
        <h2
          id="home-hero-title"
          className="max-w-2xl text-center text-2xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-3xl"
        >
          Building something somewhere in the world.
        </h2>
      </div>
      <div className="relative isolate flex min-h-[30vh] w-full flex-1 items-center justify-center before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:z-0 before:h-[82%] before:w-[88%] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-[radial-gradient(circle,rgba(96,176,238,0.58)_0%,rgba(96,176,238,0.34)_38%,rgba(96,176,238,0.14)_62%,transparent_82%)] before:blur-[14px] before:content-[''] sm:min-h-[35vh]">
        <Image
          src="/eart.png"
          alt="Ecthon"
          width={1536}
          height={1024}
          className="relative z-10 size-full object-contain illustration-float"
        />
      </div>
    </section>
  );
}
