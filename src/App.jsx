import React from "react"
import MovieCard from "./components/MovieCard";

const App = () =>
{

  const moveiNumber = 1 ; 
  

    return (
      <>
          <MovieCard movie={{
            title: "Tim's Film",
            release_date: "2024",
          }}/>

          <MovieCard movie={{
            title: "Avengers: Doomsday",
            release_date: "2026",
          }}/>

          <MovieCard movie={{
            title: "Pirates of the Carrieban",
            release_date: "2024",
          }}/>
      </>
    )
}


export default App;