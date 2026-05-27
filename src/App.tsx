
import './App.css'

import Header from './components/Header'
import Footer from './components/Footer'
import List from './components/List'
import Cart from './components/Cart'


import { useState } from 'react'
function App() {

  const [viewCart,setViewCart] = useState<boolean>(false)

  const pageContent =viewCart?<Cart/>:<List/>

  const content=( 
    <>
    <Header viewCart={viewCart} setViewCart={setViewCart}/>
    {pageContent}
    <Footer viewCart={viewCart} />
    </>
  )
  return content
}

export default App
