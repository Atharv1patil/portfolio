"use client";
import { Button } from "@/components/retroui/Button";
import {
    IconBrandX,
    IconBrandLinkedin,
    IconBrandYoutube,
    IconBrandGithub,
    IconBrandInstagram
} from "@tabler/icons-react";
import { Caveat } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
});

export default function Hero() {
    return (
        <section  id = "about" className="min-h-[calc(100vh-64px)] flex items-center relative overflow-hidden py-12 lg:py-0">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">

                {/* Left Side - Text Content */}
                <div className="space-y-5 text-center lg:text-left order-2 lg:order-1">

                    <h1 className="font-head text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-none">
                        Hi all, I'm
                        <span
                            className={`
                                inline-block
                                px-4 py-2
                                rounded-2xl
                                text-black
                                tracking-tight
                                rotate-[-2deg]
                                ${caveat.className}
                            `}
                        >
                            Atharv
                        </span>
                    </h1>

                    <p className="text-base md:text-lg lg:text-xl text-zinc-700 max-w-lg leading-relaxed mx-auto lg:mx-0">
                        A passionate Full Stack Developer having experience in building
                        modern Web and Mobile applications using many  cool libraries and
                        frameworks.
                    </p>

                    {/* Social icons */}
                    <div className="flex gap-3 justify-center lg:justify-start flex-wrap">
                        {[
                            // { href: "https://twitter.com",    Icon: IconBrandX         },
                            { href: "https://www.linkedin.com/in/atharv-patil-97b24b2a5/",   Icon: IconBrandLinkedin  },
                            // { href: "https://youtube.com",    Icon: IconBrandYoutube   },
                            { href: "https://github.com/Atharv1patil",     Icon: IconBrandGithub    },
                            // { href: "https://instagram.com",  Icon: IconBrandInstagram },
                        ].map(({ href, Icon }) => (
                            <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl border-2 border-black bg-white flex items-center justify-center hover:bg-primary hover:text-black transition-all"
                            >
                                <Icon size={22} stroke={2.5} />
                            </a>
                        ))}
                    </div>

                    {/* CTA buttons */}
                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                        <Button size="lg" variant="default" asChild>
                            <a href="/resum (2).pdf" download="Atharv_Resume.pdf">View My Resume</a>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <a href="#contact">Get In Touch</a>
                        </Button>
                    </div>
                </div>

                {/* Right Side - Image */}
                <div className="order-1 lg:order-2 flex items-end justify-center overflow-hidden
                                h-[320px] sm:h-[420px] md:h-[520px] lg:h-[calc(100vh-64px)]">
                    <img
                        src="/ABC2.png"
                        alt="Atharv Patil"
                        className="h-full w-auto object-cover object-top scale-100 origin-top translate-y-1"
                    />
                </div>

            </div>
        </section>
    );
}