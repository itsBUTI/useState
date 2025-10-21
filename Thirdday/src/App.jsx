import {useState} from 'react'
import "./App.css"
const App = () => {
    const [name, setName] = useState ("Fation");
    const [age, setAge] = useState (26);
    const [city, setCity] = useState ("Prizren");
    const [job, setJob] = useState ("Developer");
    const [language, setLanguage] = useState ("React.js");
    const [likesProgramming, setlikesProgramming] = useState (true);

    const updateDetails = () => {
        setName("Butrint");
        setAge(15);
        setCity("Prishtine");
        setJob("FrontEnd");
        setLanguage("html");
        setlikesProgramming(!likesProgramming);
    }
  return (
    <div>
      <div className='about'>
        <h2>Ndryshimi i State</h2>
        <h3>Person Details</h3>
        <p>Emri: {name}</p>
        <p>Mosha: {age}</p>
        <p>Qyteti: {city}</p>
        <p>Puna: {job}</p>
        <p>Gjuhe programimi e preferuar: {language}</p>
        <p>
            A i pelqen Prizreni?
            {likesProgramming ? "Po,Shume!" : "Jo,me pelqejne qytetet e tjera."}
        </p>
        <button onClick={updateDetails}>Ndrysho Detajet</button>
      </div>
    </div>
  )
}

export default App
 