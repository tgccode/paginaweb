import gsap from "gsap"
import {useState} from "react"
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import "./Hero.css"


gsap.registerPlugin(ScrollTrigger);

const Hero = () => {

    const [currentIndex, setCurrentIndex] = useState(1);
    const [hasClicked, setHasClicked] = useState(false);
    const [isLoading, setIsLoaing] = useState(true)

    const handleClick = () => {
        setIsLoaing(false)
    }

    useGSAP(
        () => {
            const t1 = gsap.timeline(

            )
            gsap.set(".title", {scale: 4, opacity: 0.5})
            t1.from(".title__letter", {
                yPercent: 100,
                ease: "expo.out",
                stagger: {
                    each: 0.1,
                    from: "center",
                },
                duration: 1,
            }).to(".title__letter", {
                Percent:100,
                opacity: 1,
                duration: 0.5,
            }, "<").to(".title", {
                scale: 1,
                opacity: 1
            }, "-=1")

            const t2 = gsap.timeline(
                {scrollTrigger: {
                    trigger: ".Hero-container",
                    start: "top top",
                    end: "bottom center",
                    scrub: true,
                    toggleActions: "play none reverse none",

                }}
            )
            t2.to(".Hero-container", {
               yPercent: -100,     // move it up
                opacity: 0,         // fade out
                ease: "none",
                // backgroundColor: "grey"
            })
            gsap.timeline({
                scrollTrigger: {
                trigger: ".Hero-container",
                start: "top top",
                end: "bottom top",
                scrub: true,
                toggleActions: "play none reverse none",

                },
            })
            .to(".title", {
                opacity: 0.5,
                scale: 0.8,
                ease: "none",
            });
        },
        {
            // revertOnUpdate: true,
        }
        
    )

    return (
        <>
            <div className= "Hero-container" onClick={handleClick}>
                {isLoading && (
                    <div>Loading...</div>
                )}
                <h1 className="title">
                    <span className="title__letter">t</span>
                    <span className="title__letter">o</span>
                    <span className="title__letter">p</span>
                    <span className="title__letter">g</span>
                    <span className="title__letter">e</span>
                    <span className="title__letter">c</span>
                    <span className="title__letter">o</span>
                    <span className="title__letter">n</span>
                </h1>
                <div className="logo"></div>
            </div>
            .
        </>
    )
}

export default Hero