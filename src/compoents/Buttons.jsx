import { Button } from '@mui/material'
import React, { useEffect } from 'react'
import { useState } from 'react'

const Buttons = () => {
    var [b, setb] = useState()
    useEffect(()=>(react()),[])

    const react = () => {
         setb("REACT")
    }
    
    const angular = () => {
        setb("Angular")
    }
    const nodejs = () => {
        setb("Nodejs")
    }

    




  return (
      <div>
          <h1>welcome:{b}</h1>
          <Button variant='outlined'  onClick={react}>REACT</Button>&nbsp;
          <Button variant='outlined' onClick={angular}>ANGULAR</Button>&nbsp;
          <Button variant='outlined' onClick={nodejs}>NODEjs</Button>
    </div>
  )
}

export default Buttons