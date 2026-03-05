import './about.css'

function About() {
    return (
        <div className="information">
            <div className="about">
                <h2>About</h2>
                <div className="profile">
                    <div className="imgCircle">
                        <img src="junaid_pfp.jpg" alt="" />
                    </div>
                    <div className="bio">
                        Hello! I'm Junaid, a passionate Frontend and MERN Stack Developer with a knack for creating dynamic and responsive web applications. With a strong foundation in JavaScript, React, Node.js, and MongoDB, I thrive on turning complex problems into elegant solutions
                    </div>
                    <div className="status">
                        <p>👨‍💻 naive algorist</p>

                        <p>📚 BCA 2nd Year | Tech Enthusiast</p>

                        <p>💻 MERN STACK Dev</p>

                        <p>🚀 Learning MERN Stack & ML</p>
                    </div>
                </div>
            </div>
            <div className="contact">
                <h2>Contact</h2>
                <form action="">
                    <div className="nameInp">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" id="name" />
                    </div>
                    <div className="emailInp">
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="email" />
                    </div>
                    <div className="messageInp">
                        <label htmlFor="message">Message</label>
                        <textarea name="message" id="message" cols="25" rows="10"></textarea>
                    </div>
                    <div className="submit">
                        <button>Send</button>
                        <div className="socials">
                            
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default About;