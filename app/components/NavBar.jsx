"use client"

import { navLinks } from "@/constants/index"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import Image from "next/image"

export default function NavBar() {

    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: "nav",
                start: "bottom top",
            }
        });

        navTween.fromTo("nav", { backgroundColor: 'transparent'}, {
            backgroundColor: '#00000050',
            backgroundFilter: 'blur(10px)'
        });
    })

    return (
        <nav>
            <div>
                <a href="#home" className="flex items-center gap-2">
                    <Image src="/images/logo.png" alt="Velvet Pour Logo" width={40} height={40}/>
                    <p>Velvet Pour</p>
                </a>
                <ul>
                   {navLinks.map((link) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`}>{link.title}</a>
                        </li>
                   ))} 
                </ul>
            </div>
        </nav>
    )
}