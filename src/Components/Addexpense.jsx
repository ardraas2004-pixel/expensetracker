import { Box, TextField, Typography } from '@mui/material'
import { grey } from '@mui/material/colors'
import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'


const Addexpense = () => {
    const [expense,setExpense]=useState(' ')

    const addexpense =async()=>{
        try {
            let apiResponse=await axios.post('http://localhost:3000/expenses',)
            console.log(apiResponse)
            expense()
            toast.success('expense added sucessfully')

            
        } catch (error) {
            console.log(error)
            toast.error('failed to add expense')
        }
    }
  return (
    <Box className="bg-white p-6 mb-2">
        <Box className="flex items-center py-6">
        <Typography sx={{fontWeight:'bold', mb:2}}>
            Add Expense
        </Typography >
        <Typography sx={{color:'gray'}}>
            Track your  Monthly Expenses
        </Typography>
        <Box>
            <Box>
                <TextField
                placeholder='enter rent'
                fullWidth
                size='small'/>
               
               <TextField
                placeholder='enter eletricity/water bills'
                fullWidth
                size='small'/>
                <TextField
                placeholder='enter shopping expense'
                fullWidth
                size='small'/>
                <TextField
                placeholder='enter food items'
                fullWidth
                size='small'/>
                <TextField
                placeholder='extra bills'
                fullWidth
                size='small'/>
                
                
               
                         

            </Box>
        
        </Box>

        </Box>

    </Box>
  )
}

export default Addexpense