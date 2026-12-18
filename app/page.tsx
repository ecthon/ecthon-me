import { HomeFooter } from "@/components/home/home-footer";
import { HomeHero } from "@/components/home/home-hero";
import { SiteHeader } from "@/components/home/site-header";
import { SocialLinks } from "@/components/home/social-links";

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#faf6ef] px-3 py-4 text-stone-800 sm:px-6 sm:py-8">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-start rounded-[2rem] px-3 pb-3 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
        <HomeHero />
        <SocialLinks />
      </main>
      <HomeFooter />
    </div>
  );
}
