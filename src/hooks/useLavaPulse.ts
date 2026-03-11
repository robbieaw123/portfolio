import { useCallback, useEffect, useRef } from "react";


export function useLavaPulse(containerRef: React.RefObject<HTMLDivElement | null>) {
    const cooldownRef = useRef(false);

    const spawnPulse = useCallback((x: number, y: number) => {
        if (!containerRef.current || cooldownRef.current) return;

        cooldownRef.current = true;

        const pulse = document.createElement("div");
        pulse.className = "lava-pulse";
        pulse.style.left = `${x}px`;
        pulse.style.top = `${y}px`;

        containerRef.current.appendChild(pulse);

        pulse.getBoundingClientRect();

        requestAnimationFrame(() => {
            pulse.classList.add("lava-pulse--active");
        });

        pulse.addEventListener("animationend", () => {
            pulse.remove();
        }, {once: true});

        setTimeout(() => {
            cooldownRef.current = false;
        }, 470);
    }, [containerRef]);

    useEffect(() => {
        const handler = (e: MouseEvent) => spawnPulse(e.clientX, e.clientY);
        window.addEventListener("click", handler);
        return () => window.removeEventListener("click", handler);
    }, [spawnPulse]);

    return spawnPulse;
}