"use client"

import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";

import Image from "next/image";

export default function Hero() {


    useGSAP(() => {
        const heroSplit = new SplitText('.title', { type: 'chars, words' })
        const paragraphSplit = new SplitText('.subtitle', { type: 'lines' })

        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'))

        gsap.from(heroSplit.chars, {
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06
        })

        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 1
        })

        gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            }
        })
            .to('.right-leaf', { y: 200 }, 0)
            .to('.left-leaf', { y: -200 }, 0)

    }, [])

  return (
    <section id="hero" className="noisy">
      <h1 className="title">MOJITO</h1>
      <Image
        src="/images/hero-left-leaf.png"
        className="left-leaf"
        alt="Leaf Left"
        width={140}
        height={140}
      />
      <Image
        src="/images/hero-right-leaf.png"
        className="right-leaf"
        alt="Leaf Right"
        width={140}
        height={140}
      />

      <div className="body">
        <div className="content">
            <div className="space-y-5 hidden md:block">
                <p>Cool. Crisp. Classic</p>
                <p className="subtitle">Sip the Spirit <br /> of Summer</p>
            </div>

            <div className="view-cocktails">
                <p className="subtitle">
                  Every cocktails on our menu is a blend of premium ingredients, creative flair, and timeless recipes - designed to delight yotur senses.  
                </p>
                <a href="#cocktails">View Cocktails</a>
            </div>
        </div>
      </div>
    </section>
  );
}
