import Card from "./Card";
import "./project.css"

function Project() {
    return (
        <div id="project">
            <h1 style={{ padding: "0 0 2.5rem 5.1rem" }}>Projects</h1>
            <div className="cardContainer">
                <Card 
                    imgSrc='public\cardImg.png'
                    title='Ai-Notes'
                    description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa inventore consectetur exercitationem '
                    demo='www.google.com'
                    repo='www.github.com'
                />
                <Card 
                    imgSrc='public\cardImg.png'
                    title='Ai-Notes'
                    description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa inventore consectetur exercitationem '
                    demo='www.google.com'
                    repo='www.github.com'
                />
                <Card 
                    imgSrc='public\cardImg.png'
                    title='Ai-Notes'
                    description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa inventore consectetur exercitationem '
                    demo='www.google.com'
                    repo='www.github.com'
                />
                <Card 
                    imgSrc='public\cardImg.png'
                    title='Ai-Notes'
                    description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa inventore consectetur exercitationem '
                    demo='www.google.com'
                    repo='www.github.com'
                />
                <Card 
                    imgSrc='public\cardImg.png'
                    title='Ai-Notes'
                    description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa inventore consectetur exercitationem '
                    demo='www.google.com'
                    repo='www.github.com'
                />
                <Card 
                    imgSrc='public\cardImg.png'
                    title='Ai-Notes'
                    description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa inventore consectetur exercitationem '
                    demo='www.google.com'
                    repo='www.github.com'
                />
            </div>
        </div>
    );
}

export default Project;