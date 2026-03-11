import React from "react";
import "./HeroContent.css";
import cv from "../../assets/williams_robert_CV.pdf";

const isTouchDevice = () => window.matchMedia("(pointer: coarse)").matches;

function DelayedLink({href, children}: {href: string; children: React.ReactNode}){
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if(!href) return;
        e.preventDefault();

        if(isTouchDevice()){
            window.open(href, "_blank", "noreferrer");
            return;
        }

        const el = e.currentTarget;
        el.style.transition = "opacity 0.3s ease";
        el.style.opacity = "0.2";

        setTimeout(() => {
            window.open(href, "_blank", "noreferrer");
            setTimeout(() => {
                el.style.opacity ="";
                el.style.transition="";
            }, 300);
        }, 1000);
    };

    return(
        <a className="hero-link" href={href} onClick={handleClick} rel="noreferrer">
            {children}
        </a>
    )
}
export default function HeroContent(){
    return(
        <>
            <div className="ui">
                <div className="card">
                    <p className="eyebrow">Backend Developer</p>
                    <p className="eyebrow">Comfortable across the stack</p>

                    <h1 className="name">
                        <span>Robert</span>
                        <em>Augustas</em>
                        <span>Williams</span>
                    </h1>

                    <div className="rule"/>

                    <div className="meta">
                        <div className="meta-row">
                            <span className="meta-label">Status</span>
                            <span className="meta-value">
                                <span className="status-dot"/>
                                Open to work
                            </span>
                        </div>
        
                        <div className="meta-row">
                            <span className="meta-label">Focus</span>
                            <span className="meta-value">
                                <span className="opaque-dot"/>
                                Systems &amp; Backend
                            </span>
                        </div>

                        <div className="meta-row">
                            <span className="meta-label">Currently</span>
                            <span className="meta-value">
                                <span className="opaque-dot"/>
                                Thesis - Malmö University
                            </span>
                        </div>
                    </div>

                    <div className="links">
                        <DelayedLink href="https://github.com/robbieaw123">Github</DelayedLink>
                        <DelayedLink href="https://www.linkedin.com/in/robert-williams-276709385/">LinkedIn</DelayedLink>
                        <DelayedLink href={cv}>CV</DelayedLink>
                    </div>
                </div>
            </div>
            <p className="year-mark">© 2026</p>
        </>
    )
}