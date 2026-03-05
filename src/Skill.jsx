import "./skill.css"
import Button from "./Button";
function Skill() {
    return ( 
        <div id="skill">
            <h1 style={{padding: "0 0 2.5rem 5.1rem"}}>Skills</h1>
            <div>
                <Button name="HTML"/>
                <Button name="CSS"/>
                <Button name="JavaScript"/>
            </div>
        </div>
     );
}

export default Skill;