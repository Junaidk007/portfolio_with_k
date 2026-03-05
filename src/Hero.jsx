import "./hero.css"
import Button from "./Button";

function Hero() {
    return (
        <div id="hero">
            <div className="sec1">
                <div className="intro">
                    <h1>Hi, I’m Junaid</h1>
                    <h2>Frontend & MERN Stack Developer</h2>
                </div>
                <div className="btnGrp">
                    <Button name="Hire Me" classN="hoverBtn" />
                    <Button name="Projects" />
                </div>
            </div>
            <div className="sec2">
                <div className="circle">
                    <div className="imgDiv">
                        <img src="junaid_pfp.jpg" alt="img" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero;