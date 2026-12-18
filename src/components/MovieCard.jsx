import React from "react"
import "../css/MovieCard.css"

const MovieCard = ({movie}) =>
{

    function favClick()
    {
        alert("Clicked")
    }


    return (
        <div className="movive-card">

            <div className="movie-poster">

                <img src={movie.url} alt={movie.title} />

                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={favClick}>♡</button>
                </div>

            </div>

            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>

        </div>
    )
}

export default MovieCard;