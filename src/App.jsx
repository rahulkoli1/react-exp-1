import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import {Link, Routes, Route} from 'react-router-dom'
import { useState } from 'react'

function App() {
  const [user, setUser] = useState({})
  
  //String format
  /* const saveData =()=>{
    localStorage.setItem("username","Sneha");
  } */

  //String format
  /* const getData =()=>{
    const name = localStorage.getItem("username");
    console.log(name);
  } */

    //Object format
    const saveData =()=>{
      const userData = {
        name:"Komal", 
        age:"25"
      }

      localStorage.setItem("user", JSON.stringify(userData))
    }

    //Object format
    const getData =()=>{
      const user = JSON.parse(localStorage.getItem("user"));
      console.log(user)
      setUser(user)
    }

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/About" element={<About/>}></Route>
        <Route path="/Contact" element={<Contact/>}></Route>
      </Routes>

      <button onClick={saveData} type="button">Save Data</button>
      <button onClick={getData} type="button">Get Data</button>

      <div>
      <h1>User Data</h1>
      <h2>Name: {user.name}</h2>
      <h2>Age: {user.age}</h2>
      </div>

    </div>
  )
}

export default App
