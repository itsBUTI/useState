import React from 'react'
// import './App.css'

function App() {
  var mosha = 25;
  var emri = 'Fation';
  var mbiemri = 'Krasniqi';
  var x = 1 ;
  var mbledhja = 2+2;
  const currentDate = new Date().toLocaleDateString();

  return (
    <div>
      <h1>{mosha}</h1>
      <h1>{emri}</h1>
      <h1>{mbiemri}</h1>
      <h1>{mbledhja}</h1>

      <p id='hello'>Hello React JS</p>
      <p className='hello2'>Hello test2</p>
      <p>Todays date is:{currentDate}</p>
      <p style={{color: 'blue',fontSize: '20px'}}>Styled Text</p>
      {/* {Funlsopmo anonim nuk ka emer eshte shum i thjesht dhe efikas} */}
      <button onClick={() => alert('Button clicked!')}>Click me 2</button>
      <p style={{color:'green',fontSize: '18px',cursor:'pointer'}}
      onMouseOver={(e) => e.target.style.color='red'}
      onMouseOut={(e) => e.target.style.color='green'}>
        Hover
      </p>
      {/* funksion qe ndryshonn ngjyren e elemntit qe eshte target i venetut  e.target ne te kuqe*/}
    </div>
  )
}

export default App
