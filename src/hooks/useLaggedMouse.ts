import { useEffect, useRef } from "react";

export function useLaggedMouse<T extends HTMLElement>(lag= 20){
    const ref = useRef<T>(null);
    const cur = useRef({ x:0, y:0});
    const target = useRef({ x:0, y:0});
    const raf = useRef(0);

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            target.current = {x: e.clientX, y: e.clientY};
        };

        const tick = () => {
            cur.current.x += (target.current.x - cur.current.x) / lag;
            cur.current.y += (target.current.y - cur.current.y) / lag;

            if(ref.current){
                const x = Math.round(cur.current.x);
                const y = Math.round(cur.current.y);
                ref.current.style.transform = `translate(${x}px, ${y}px)`;
            }
            
            raf.current = requestAnimationFrame(tick);
        };

        window.addEventListener("mousemove", onMove);
        tick();

        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf.current);
        };
    }, [lag]);

    return ref;
}