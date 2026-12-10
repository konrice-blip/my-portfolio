"use client";


import { useEffect, useRef, type ReactNode } from "react";
import { useAnimate } from "motion/react";


export default function Marquee({
  children,
  duration = 30,
  direction = "left",
}: {
  children: ReactNode;
  duration?: number;
  direction?: "left" | "right";
}) {
  const [scope, animate] = useAnimate();
  const controls = useRef<ReturnType<typeof animate> | null>(null);


  useEffect(() => {
    controls.current = animate(
      scope.current,
      { x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] },
      { duration, ease: "linear", repeat: Infinity }
    );
    return () => controls.current?.stop();
  }, [animate, scope, duration, direction]);


  return (
    <div
      onMouseEnter={() => controls.current?.pause()}
      onMouseLeave={() => controls.current?.play()}
      className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div ref={scope} className="flex w-max">
        {children}
      </div>
    </div>
  );
}