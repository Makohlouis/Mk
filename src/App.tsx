import React from 'react'

import Navbar from './components/Navbar'
import SignLogin from './components/SignLogin'
import Login from './components/login/Login'
import Images from './components/login/Images'
import Footer from './components/main/Footer'
import Lastfooter from './components/main/LastFooter'
<main />

function App() {
  return (
    <div>
       
      <Navbar />
      <SignLogin />
     
      <main className="pt-36">
        <Images />
         <Login/>
        <Footer />
        <h1 className='m-12'><hr /></h1>
        <Lastfooter />
      </main>
    </div>
  )
}

export default App
