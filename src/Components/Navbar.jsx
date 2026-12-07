import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <Box className="bg-green-800 p-6 flex ">
        <Box className="flex flex-row justify-between items-center">
            <Typography sx={{color:'white',fontWeight:'bold'}}>
              Expense Tracker  
            </Typography>

                 
               <Box className="flex gap-3 mb-2">
                <Button component={Link} to='/' sx={{fontSize:'25', color:'white'}}>Add expense</Button>
                <Button component={Link} to='/view' sx={{fontSize:'25', color:'white'}}>View expense</Button>
            </Box>
        </Box>
    </Box>
  )
}

export default Navbar