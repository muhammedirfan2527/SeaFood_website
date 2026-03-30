import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';
import {Link, useNavigate} from 'react-router-dom';

const ProductDisplay = (props) => {
    const {product} = props;
    const {addToCart} = useContext(ShopContext);
    const navigate = useNavigate();

    const handleAddToCart = () => {
      if(!localStorage.getItem('auth-token')) {
      //  alert('Please log in first to add items to the cart.');
       navigate('/login');
        
      }else{
        addToCart(product.id);
      }
    };

  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
            <img src={product.image} alt="" />
        {/*    <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />     */}
        </div>
        <div className="productdisplay-img">
        {/*    <img className='productdisplay-main-img' src={product.image} alt="" />   */}
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
        {/*    <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <p>(122)</p>  */}
        </div>   
        <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-old">{product.price_kg}/- kg</div>
            <div className="productdisplay-right-price-new">{product.gram_pack} mm in size</div>
        </div>
      {/*  <div className="productdisplay-right-description">
        A lightweight, usually knitted, pullover shirt, close-fitting and with
          a round neckline and short sleeves, worn as an undershirt or outer
          garment.
        </div>   */}
     {/*   <div className="productdisplay-right-size">
            <h1>Select Size</h1>
            <div className="productdisplay-right-size">
                <div>S</div>
                <div>M</div>
                <div>l</div>
                <div>XL</div>
                <div>XXL</div>
            </div>
        </div>   */}
        <button onClick={handleAddToCart}>ADD TO CART</button>
    {/*   <p className='productdisplay-right-category'><span>Category :</span> Women , T-shirt, Crop Top</p> 
        <p className='productdisplay-right-category'><span>Tags :</span> Modern, Latest</p>  */}
      </div>
    </div>
  )
}

export default ProductDisplay
