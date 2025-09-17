import { Button, TextField } from '@mui/material'
import React from 'react'

export const Signup = () => {
  return (
      <div>
          <h1>signup</h1>  
        
          <TextField label="name" variant='standard' /><br/><br/>
          <TextField label="Email" variant='standard' /><br/><br/>
          <TextField label="user name" variant='standard' /><br/><br/>
          <TextField label="Password" variant='standard' /><br/><br/>
          <Button variant='outlined'>submit</Button>



          

    </div>
  )
}