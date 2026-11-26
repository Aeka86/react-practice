
import { useState } from 'react'
import './App.css'

const { useState, useEffect } = React;

export function FruitsSearch() {
  const [query, setQuery] = useState('');

  return (
    <div id='search-container'>
<form action="">
<label htmlFor="search-input">Search for fruits:</label>
<input id='search-input' type='search' />

</form>
    </div>
  )
  

}