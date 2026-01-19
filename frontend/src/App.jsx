import React from 'react';
import { useState, useEffect } from 'react'

function App() {

    const [data, setData] = useState([])

    useEffect(() => {
        const fetchData = async () => {
        try {
            const res = await fetch('/api/')
            const json = await res.json()
            console.log(json)
            setData(json)
        } catch (err) {
            console.error('Failed to fetch data:', err)
        } 
        }
        fetchData()
    }, [])


  return (
    <main>
        <h1>TEST!!!!</h1>
        <h2>{data.message}</h2>
    </main>
  );
}

export default App