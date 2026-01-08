import { Route } from "react-router";
import Header from "./components/header/Header";
import { BrowserRouter as Router, Routes } from "react-router-dom";
import Product from "./components/product/Product";
import Cart from "./components/cart/Cart";

const App = () => {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
    </>
  );
};
export default App;
