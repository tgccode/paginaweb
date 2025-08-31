import gsap from "gsap"
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { ScrollTrigger } from "gsap/all";
import "./Main.css"

gsap.registerPlugin(ScrollTrigger);
console.log("dfsdfsdIn Main")


const Main = () => {
 const mainRef = useRef();

  useGSAP(
    () => {
      gsap.from(".main-content", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top 80%", // triggers when top of main hits 80% of viewport
          toggleActions: "play none reverse none",
        },
      });
    },
    { scope: mainRef,
      // revertOnUpdate: true,

     }
  );

  return (
    <main ref={mainRef} className="main-container">
      <div className="main-content">
        <h2>Main Section</h2>
        <p>This content animates when it enters the viewport after Hero.</p>
      </div>
    </main>
  );

}

export default Main