import { useEffect, useState } from 'react'

import { HashRouter } from 'react-router'
import { Routes } from 'react-router'
import { Route } from 'react-router'

import Layout from './layouts/Layout/Layout'

import Home from './pages/Home/Home'
import Calculator from './pages/Calculator/Calculator'
import Animation from './pages/Animation/Animation'
import Components from './pages/Components/Components'
import TodoList from './pages/TodoList/TodoList'
import Product from './pages/Product/Product'
import Cart from './pages/Cart/Cart'
import Login from './pages/Login/Login'

import { CartProvider } from './contexts/CartContext'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.min.css'

import './App.css'

// HashRouter, BrowserRouter, MemoryRouter
// localhost:5173/#/<paths>     // HashRouter *cpmpatable old
// localhost:5173/<paths>      // BrowserRouter *production
// localhost:5173              // MemoryRouter

// App -> Layout -> Navbar (buttons)
// tab -> (props)

const intTab = 'home'


function App() {
  const [token, setToken] = useState('')
  const [role, setRole] = useState('')


  const [tab, setTab] = useState('')

  useEffect(() => {
    setTab(intTab)
  }, [])


  if (token === '') {
    return (<Login setToken={setToken} setRole={setRole} />)
  } else {
    // first load
    return (
      <CartProvider>
        <div className='app-container'>
          <HashRouter>
            <Routes>
              <Route element={<Layout tab={tab} setTab={setTab} setToken={setToken} />}>
                <Route path={'/'} element={<Home />} />
                <Route path={'/home'} element={<Home />} />
                <Route path={'/calculator'} element={<Calculator />} />
                <Route path={'/components'} element={<Components />} />
                <Route path={'/animation'} element={<Animation />} />
                <Route path={'/todo'} element={<TodoList />} />
                <Route path={'/product'} element={<Product />} />
                <Route path={'/cart'} element={<Cart />} />
              </Route>
            </Routes>
          </HashRouter>
        </div>
      </CartProvider>
    )
  }
}

export default App
