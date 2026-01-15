import { createRoot } from 'react-dom/client'
import './Pages/Styles/home.css'
import './Pages/Styles/main.css'
import Home from './Pages/Home.jsx'
import Eletronics from './Pages/Eletronics.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import Fashion from './Pages/Fashion.jsx'
import Accessories from './Pages/Accessories.jsx'
import Bags from './Pages/Bags.jsx'
import Header from './Components/Header.jsx'
import Footer from './Components/Footer.jsx'
import Cart from './Pages/Cart.jsx'
import ScrollToTop from './Components/ScrollToTop.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
    <ScrollToTop></ScrollToTop>
      <Header />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/eletronics' element={<Eletronics />}></Route>
        <Route path='/fashion' element={<Fashion></Fashion>} />
        <Route path='/accessories' element={<Accessories></Accessories>}></Route> 
        <Route path='/bags' element={<Bags></Bags>} />
        <Route path='/cart' element={<Cart></Cart>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </>
)
