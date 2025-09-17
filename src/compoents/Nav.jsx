import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
      <div>
          <AppBar>
              <Toolbar>
                  <h3>myapp</h3>&nbsp;
                  <Link to="/login">
                      <Button variant='contained'>Login</Button>&nbsp;
                  </Link>
                  <Link to="/signup">
                      <Button variant='contained'>signup</Button>&nbsp;
                  </Link>
                  <Link to="/table">
                      <Button variant='contained'>table</Button>
                  </Link>
                  <Link to="state">
                      <Button variant='contained'>StateBasics</Button>
                  </Link>
                  <Link to="count">
                      <Button variant='contained'>Count</Button>
                  </Link>
                  <Link to="button">
                      <Button variant='contained'>Buttons</Button>
                  </Link>
                  <Link to="product">
                      <Button variant='contained'>Products</Button>
                  </Link>
              </Toolbar>
          </AppBar>
      </div>
    
  )
}

export default Nav