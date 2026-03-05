import "./navbar.css"

function Navbar() {
    return ( 
        <nav id="nav">
            <div className="navMain">
                <div className="brand">
                    <p>Junaid.dev</p>
                </div>
                <div className="listCont">
                    <ul>
                        <li>About</li>
                        <li>Skills</li>
                        <li>Projects</li>
                        <li>Contacts</li>
                    </ul>
                </div>
            </div>
        </nav>
     );
}

export default Navbar;