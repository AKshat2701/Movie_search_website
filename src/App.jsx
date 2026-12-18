
import React from "react"
import Home from "./pages/Home"
import {Routes, Route} from "react-router-dom"
import Favourite from "./pages/Favorites"
import Navbar from "./components/Navbar"
import "./css/App.css"

const App = () =>
{
    return (
      <div>
        <Navbar/>
        <main className="main-content">
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/favorites" element=       {<Favourite/>}/>
            </Routes>
        </main>
      </div>
    );
}


export default App;