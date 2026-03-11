import { useRef } from "react";
import { useLaggedMouse } from "../../hooks/useLaggedMouse";
import { useLavaPulse } from "../../hooks/useLavaPulse";
import "./LavaLampBackground.css"

const BlobFilter = () => (
    <svg style={{position: "fixed", top:0, left: 0, width: 0, height: 0}}>
                <defs>
                    <filter id="lava-blob">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"/>
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                            result="lava-blob"
                        />
                        <feBlend in="SourceGraphic" in2="lava-blob" />
                    </filter>
                </defs>
            </svg>
);

export default function LavaLampBackground(){
    const interactiveRef = useLaggedMouse<HTMLDivElement>(20);
    const bgRef = useRef<HTMLDivElement>(null);

    useLavaPulse(bgRef);

    return(
        <>
            <BlobFilter/>

            <div className="lava-bg" ref={bgRef}>
                <div className="lava-gradients">
                    <div className="lg1"/>
                    <div className="lg2"/>
                    <div className="lg3"/>
                    <div className="lg4"/>
                    <div className="lg5"/>
                    <div className="lava-interactive" ref={interactiveRef}/>
                </div>
            </div>
        </>
    );
}