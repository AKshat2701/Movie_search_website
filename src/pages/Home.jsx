import React from "react"
import MovieCard from "../components/MovieCard";
import {useState} from "react"
import "../css/Home.css"

const Home = () =>
{

    const [ searchQuery, setSearchQuery] = useState("");

    const movies = 
    [
        { id: 1, title: "John Wick", release_date: "2014" },
        { id: 2, title: "Avengers: Endgame", release_date: "2019" },
        { id: 3, title: "Pirates of the Caribbean: The Curse of the Black Pearl", release_date: "2003" }
    ]

    const handleSearch = (e) =>
    {
        e.preventDefault();
        alert(searchQuery)
        setSearchQuery("")
    }


    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search for movies.." className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />

                <button 
                type="submit" className="search-button">Search</button>
            </form>

            <div 
            className="movies-grid">
                {
                    movies.map(movie =>
                        (
                            <MovieCard movie={movie} key={movie.id}/>
                        )
                    )
                         
                }
            </div>
        </div>
    )
}

export default Home;