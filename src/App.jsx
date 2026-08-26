import AddProduct from "./Components/AddProduct";
import ProductList from "./Components/ProductList";
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductList />} />

          <Route path="/products" element={<ProductList />} />

          <Route path="/add-product" element={<AddProduct />} />

          <Route path="/edit/:id"  element={<AddProduct />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App;