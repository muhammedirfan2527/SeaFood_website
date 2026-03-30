import React, { useContext } from 'react'
import './CSS/ShopCategory.css'
import { ShopContext } from '../Context/ShopContext'
import dropdown from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Item/Item'

const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext);
  return (
    <div className='shop-category'>
    {/*  <img className='shopcategory-banner' src={props.banner} alt="" />   */}
      <div className="shopcategory-indexSort">
        <p>
       {/*   <span>Showing 1-12</span> out of 36 products    */}
        </p>
        <div className="shopcategory-sort">
      {/*    Sort by <img src={dropdown} alt="" />      */}
        </div>
      </div>
      <div className="shopcategory-products">
        {all_product.map((item,i)=>{
          if (props.category===item.seafood) {
            return <Item key={i} id={item.id} name={item.name} image={item.image} price_kg={item.price_kg} gram_pack={item.gram_pack}/>
          }
          else{
            return null;
          }
        })}
      </div>
   {/*   <div className="shopcategory-loadmore">
        Exlore More
      </div>  */}  
    </div>
  )
}

export default ShopCategory
