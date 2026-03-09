"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable, SplitText } from "gsap/all";
import { useRef } from "react";

type PageTitleContentProps = {
  title: string;
  subtitle?: string;
};

gsap.registerPlugin(Draggable, SplitText);

export default function PageTitleContent(props: PageTitleContentProps) {
  const textRef = useRef<HTMLDivElement | null>(null);
  const splitRef = useRef<SplitText | null>(null);

  useGSAP(() => {
    if (!textRef.current) return;

    splitRef.current = new SplitText(textRef.current, {
      type: "words,chars",
    });

    gsap.from(splitRef.current.chars, {
      duration: 0.3,
      opacity: 0,
      y: 10,
      stagger: 0.03,
      ease: "power2.out",
      filter: "blur(12px)",
    });

    return () => {
      splitRef.current?.revert();
    };
  }, []);

  return (
    <section className="flex flex-row justify-between bg-white text-black pt-24 xl:pt-32 px-5 sm:px-10 lg:px-20 items-center">
      <h2
        className="font-brockmann font-semibold text-3xl md:text-5xl lg:text-6xl xl:text-8xl py-10 w-full bg-no-repeat bg-cover bg-center"
        ref={textRef}
      >
        {(() => {
          const words = props.title.trim().split(" ");
          const lastWord = words.pop();
          return (
            <>
              {words.join(" ")}{" "}
              <span className="text-blue-300">{lastWord}</span>
            </>
          );
        })()}
      </h2>
      {props.subtitle && (
        <h4 className="font-geist h-full text-lg w-full">{props.subtitle}</h4>
      )}
    </section>
  );
}
