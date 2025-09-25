import { useState ,useEffect} from 'react'
import './App.css'
import {Component} from './Update'

function App() {
  const url = 'https://motivational-spark-api.vercel.app/api/quotes/random';
  const[author,setAuthor] = useState(" ");
  const[quotes,setQuotes] = useState(" ");
  const[cnt,setCnt] = useState(0);

  useEffect(()=>{
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
      setAuthor(data.author)
      setQuotes(data.quote)
    })
  },[cnt])
  
  function update(){
    setCnt(cnt+1);
  }
  return (
    <div className="container">
      <h1>QUOTES</h1>
      <Component author={author} quotes={quotes}></Component>
      <button onClick={update}>Get New Quote</button>
    </div>
  )
}

export default App
