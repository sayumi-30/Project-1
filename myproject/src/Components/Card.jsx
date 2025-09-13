function Card(props) {
    return(
        <div className="card">
            <img
            src="image 2.jpg"
            alt="image"
            width={500}
        />
        <h1>{props.title}</h1>
        <p>{props.para}</p>
        </div>
    );
}

export default Card;