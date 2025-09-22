import { Route, Routes } from "react-router-dom"
import { Cart, Home, Products, Users } from "../pages"

const PageRoute = () => {
  return (
    <div className="w-[80%] h-[100vh] overflow-y-auto">
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/users" element={<Users/>} />
        <Route path="/cart" element={<Cart/>} />
    </Routes>        
    </div>

  )
}

export default PageRoute