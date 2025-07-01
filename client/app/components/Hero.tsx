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
            className={`min-h-[900px] -translate-y-22 flex justify-center items-center rounded-b-[40px] relative overflow-hidden ${bg} ${text}`}
        >
            <main className="max-w-6xl flex gap-14 justify-center items-center flex-col relative z-10">
                <div className={`flex justify-center items-center ${text} text-center font-fustat font-light rounded-full w-fit ${glassCard} px-5 py-2.5 mx-auto`}>
                    Code once build everywhere visualize everything.
                </div>
                <div>
                    <div className="flex flex-col gap-5 justify-center items-center text-center">
                        <h1 className={`text-6xl font-bold font-jura ${text} text-center tracking-tighter uppercase flex-1 w-full`}>
                            Migrate and Visualize code <br /> across frameworks.
                            Instantly.
                        </h1>
                        <p className={`max-w-3xl ${textMuted} text-center font-fustat text-xl mx-auto`}>
                            AGAMIFY lets you import any codebase, visualize its
                            architecture, and transform it into other frameworks
                            using one intelligent agent.
                        </p>
                    </div>
                    <div className="flex justify-center items-center mt-10 gap-5">
                        <button
                            className={`${buttonPrimary} px-6 py-3 rounded-full font-inter cursor-pointer select-none transition-colors ease`}
                            onClick={handleGetStarted}
                        >
                            GET STARTED
                        </button>
                        <button className={`${buttonSecondary} px-6 py-3 rounded-full font-inter cursor-pointer select-none transition-colors ease`}>
                            TRY A DEMO
                        </button>
                    </div>
                </div>
            </main>
            <div className="absolute -bottom-10 left-0 w-full overflow-hidden">
                <Image
                    src={HeroGradient}
                    alt="Hero gradient background"
                    className="w-full h-screen object-cover pointer-events-none select-none"
                    style={{ objectFit: "cover" }}
                />
            </div>
        </section>
    );
};

export default Hero;
