import { Button } from '@mui/material'
import React, { useState } from 'react'

const Count = () => {
    var [a, seta] = useState(0)


    const add = () => {
         seta(a+1) 
      }

    const fail = () => {
          seta(a-1)
      }
  return (
      <div>
          <h1>COUNT {a}</h1>
          <Button variant='contained' color='success' onClick={add}>+</Button>&nbsp;
          <Button variant='contained' color='error' onClick={fail}>-</Button>
    </div>
  )
}

export default Count