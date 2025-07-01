"use client";

import Image from "next/image";
import HeroGradient from "@/components/svg/heroGradient.png";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { useThemeClasses } from "../hooks/useThemeClasses";

const Hero = () => {
    const router = useRouter();
    const { status } = useSession();
    const { bg, text, textMuted, glassCard, buttonPrimary, buttonSecondary } = useThemeClasses();

    const handleGetStarted = () => {
        if (status === "authenticated") {
            router.push("/dashboard");
        } else {
            signIn("github", { callbackUrl: "/dashboard" });
        }
    };

    return (
        <section
            className={`min-h-[800px] md:min-h-[900px] -translate-y-10 md:-translate-y-22 flex justify-center items-center rounded-b-[24px] md:rounded-b-[40px] relative overflow-hidden ${bg} ${text}`}
        >
            <main className="w-full max-w-6xl flex flex-col gap-10 md:gap-14 justify-center items-center relative z-10 px-4 md:px-0">
                <div className={`flex justify-center items-center ${text} text-center font-fustat font-light rounded-full w-fit ${glassCard} px-4 py-2 md:px-5 md:py-2.5 mx-auto text-xs md:text-base`}>
                    Code once build everywhere visualize everything.
                </div>
                <div className="w-full">
                    <div className="flex flex-col gap-4 md:gap-5 justify-center items-center text-center">
                        <h1 className={`text-4xl md:text-6xl font-bold font-jura ${text} text-center tracking-tighter uppercase flex-1 w-full leading-tight md:leading-[1.1]`}>
                            Migrate and Visualize code <br className="hidden md:block" /> across frameworks. Instantly.
                        </h1>
                        <p className={`max-w-full md:max-w-3xl ${textMuted} text-center font-fustat text-base md:text-xl mx-auto px-2 md:px-0`}>
                            AGAMIFY lets you import any codebase, visualize its
                            architecture, and transform it into other frameworks
                            using one intelligent agent.
                        </p>
                    </div>
                    <div className="flex flex-col md:flex-row justify-center items-center mt-8 md:mt-10 gap-4 md:gap-5 w-full">
                        <button
                            className={`${buttonPrimary} w-full md:w-auto px-6 py-3 rounded-full font-inter cursor-pointer select-none transition-colors ease text-base md:text-lg`}
                            onClick={handleGetStarted}
                        >
                            GET STARTED
                        </button>
                        <button className={`${buttonSecondary} w-full md:w-auto px-6 py-3 rounded-full font-inter cursor-pointer select-none transition-colors ease text-base md:text-lg`}>
                            TRY A DEMO
                        </button>
                    </div>
                </div>
            </main>
            <div className="absolute bottom-0 w-full flex items-center justify-center">
                <Image
                    src={HeroGradient}
                    alt="Hero gradient background"
                    className="w-full md:h-3/4 lg:h-[900px] overflow-visible inset-0 object-cover pointer-events-none select-none"
                    style={{ objectFit: "cover" }}
                />
            </div>
        </section>
    );
};

export default Hero;
