import './App.css';
import Navbar from './Components/Navbar/Navbar';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Assets/banner_mens.png'
import women_banner from './Components/Assets/banner_women.png'
import kid_banner from './Components/Assets/banner_kids.png'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/Fish' element={<ShopCategory banner={men_banner} category="Fish"/>}/>
          <Route path='/Shellfish' element={<ShopCategory banner={women_banner} category="Shellfish"/>}/>
          <Route path='/Cephalopods' element={<ShopCategory banner={kid_banner} category="Cephalopods"/>}/>
          <Route path='/Echinoderms' element={<ShopCategory banner={kid_banner} category="Echinoderms"/>}/>
          <Route path='/Tunicates' element={<ShopCategory banner={kid_banner} category="Tunicates"/>}/>
          <Route path='/Roe' element={<ShopCategory banner={kid_banner} category="Roe"/>}/>
          <Route path="/product" element={<Product />}>
            <Route path=':productId' element={<Product/>}/>
          </Route>
          <Route path='/cart' element={<Cart/>}/> 
          <Route path='/order' element={<PlaceOrder />}/>
          <Route path='/login' element={<LoginSignup/>}/>
        </Routes>
        <Footer />
      </BrowserRouter>
      
    </div>
  );
}

export default App;
