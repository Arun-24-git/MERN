import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'


const StateBasics = () => {

    var [a, seta] = useState("arun")
    var [b, setb] = useState()


        const ChangeName = (e) => {
    
            console.log(e.target.value)
    
            seta(e.target.value)
        }

    const click = () => {

        setb(a)
    }



  return (
      <div>
          <h1>welcome {b}</h1>
          <TextField variant='outlined' onChange={ChangeName} />
          <Button sx={{ width: 50 }} variant='contained' onClick={click} >ADD</Button>
          
    </div>
  )
}

export default StateBasics