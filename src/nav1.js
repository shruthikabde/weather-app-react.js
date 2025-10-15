import React from 'react'
import { BrowserRouter, Link, Route, Routes} from 'react-router-dom'
import Home from './Home'
import Change1 from './change'
import Gallery from './Card'
import Events from './events'

function Nav1(){
     return(
          <>
          <ul>
               <Link to="/"></Link>
               <Link to="/home"><li>Home</li></Link>
               <Link to="/about"><li>About</li></Link>
               <Link to="/contact"><li>Contact</li></Link>
          </ul>
          </>
     )
}

function Main(){
     return(
          <>
          <BrowserRouter>
          <Nav1></Nav1>
          <Routes>
               <Route path="/" element={<Events/>}></Route>
               <Route path="/home" element={<Home/>}></Route>
               <Route path="/about" element={<Change1/>}></Route>
               <Route path="/contact" element={<Gallery />}></Route>
          </Routes>
          </BrowserRouter>
          </>
     )
}


export default Main