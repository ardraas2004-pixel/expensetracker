
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Addexpense from './Components/Addexpense'
import Navbar from './Components/Navbar'
import Viewexpense from './Components/Viewexpense'
import { ToastContainer } from 'react-toastify/unstyled'


function App() {
  
  return (
    <>

    <Navbar/>
    <Routes>
      
      <Route path='/view' element={<Viewexpense/>}/>
      <Route path='/' element={<Addexpense/>}/>


    </Routes>
    <ToastContainer
position="top-right"
autoClose={5000}
/>
    </>
     

      
  )
}

export default App
