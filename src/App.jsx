
import { useState, useEffect } from 'react'
import './App.css'

export default function FruitsSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  function handleSubmit (e) {
    e.preventDefault()
    } 

  return (
    <div id='search-container'>
<form action="">
<label htmlFor="search-input">Search for fruits:</label>
<input id='search-input' 
type='search' 
value={query}
onChange={(e) => setQuery(e.target.value)}
/>

</form>
    </div>
  )
  

}