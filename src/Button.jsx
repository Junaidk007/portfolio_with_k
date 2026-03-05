import "./hero.css"

function Button({name, classN}) {

    let style = {
            backgroundColor: "#000000ff",
            padding: "1rem",
            minWidth: "5rem",
            borderRadius: "2rem",
            border: "none",
            color: "white"
        }
        
    return ( 
        <button style={style} className={classN} >
            {name}
        </button>
     );

     // all the attributes will be store in props object.
}

export default Button;