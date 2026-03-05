import './card.css'

function Card({imgSrc, title, description, demo, repo}) {
    return (
        <div className="card">
            <div className="img">
                <img src={imgSrc} alt="cardImage" />
            </div>
            <div className="descriptionBox">
                <h2 className="title">{title}</h2>
                <p className="descritption">{description}</p>
                <a href={demo}>Demo</a>
                <a href={repo}>Repo</a>
            </div>
        </div>
    );
}

export default Card;