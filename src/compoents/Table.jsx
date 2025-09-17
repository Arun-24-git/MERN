import { Table,TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Tabl = () => {
    var [user, setuser] = useState([])
    axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res) => {
            console.log(res.data)
            setuser(res.data)
        }    
    )

  return (
      <div>
          <TableContainer><br/><br/>
              <Table>
              <TableHead>
                  <TableRow>
                      <TableCell>NAME</TableCell>
                      <TableCell>USERNAME</TableCell>
                      <TableCell>CITY</TableCell>
                      <TableCell>EMAIL</TableCell>
                 </TableRow>
              </TableHead>
                  <TableBody>
                      {user.map((val)=>{
                          return(
                          <TableRow>
                          <TableCell>{val.name}</TableCell>
                          <TableCell>{val.username}</TableCell>
                          <TableCell>{val.address.city}</TableCell>
                          <TableCell>{val.email}</TableCell>
                      </TableRow>
                          )
                      })}

                  </TableBody>
                  </Table>
              </TableContainer>
              
    </div>
  )
}

export default Tabl