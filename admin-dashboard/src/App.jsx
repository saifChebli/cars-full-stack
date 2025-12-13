import React from 'react'
import Login from './pages/Login'
import ForgetPassword from "./pages/ForgetPassword"
import Category from './pages/Category'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import AddProduct from './pages/AddProduct'
import Layout from './containers/Layout'
const App = () => {
  return (
    <Router>
      <Routes>
          <Route path='/login' element={<Login/>} />
          <Route path='/forgetpassword' element={<ForgetPassword/> } />
          <Route path='/' element={<Layout />}>
            <Route path='/category' element={<Category />} />
            <Route path='/add-product' element={<AddProduct />} />
          </Route>
      </Routes>
    </Router>
  )
}

export default App