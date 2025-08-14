import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes ,Route} from 'react-router'
import Layout from './components/common/Layout.jsx'
import Home from './components/pages/Home.jsx'
import About from './components/pages/About.jsx'
import Contact from './components/pages/Contact.jsx'
import Cart from './components/pages/Cart.jsx'

import MainContext from './context/MainContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <MainContext>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
   
        </Route>
      </Routes>
    </BrowserRouter>
    </MainContext>
  </StrictMode>,
)
