import React from 'react'
import '../main.css'
import Navbar from './Componets/Navbar'
import Header from './Componets/Header'
import About from './Componets/About'
import Projects from './Componets/Projects'
import Testimonials from './Componets/Testimonials'
import Contact from './Componets/Contact'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import Footer from './Componets/Footer'


const App = () => {
  return (
    <div>
      {/* <h1 className='bg-amber-500'>hello</h1> */}
      <ToastContainer/>
      <Navbar/>
      <Header/>
      <About/>
      <Projects/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
