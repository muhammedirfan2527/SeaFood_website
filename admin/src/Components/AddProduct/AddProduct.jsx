import React, { useState } from 'react'
import './AddProduct.css'
import upload_area from '../../assets/upload_area.svg'

const AddProduct = () => {

    const [image,setImage] = useState(false);
    const [productDetails,setProductDetails] = useState({
        seafood:"Fish",
        name:"",
        price_kg:"",
        gram_pack:"",
        qty_kg:"",
        image:""
    })

    const imageHandler = (e) =>{
        setImage(e.target.files[0]);
    }
    const changeHandler = (e) =>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
    }

    const Add_Product = async () => {
        console.log(productDetails);
        let responseData;
        let product = productDetails;

        let formData = new FormData();
        formData.append('product',image);

        await fetch('http://localhost:4000/upload',{
            method:'POST',
            headers:{
                Accept:'application/json',
            },
            body:formData,
        }).then((resp) => resp.json()).then((data)=>{responseData=data});

        if(responseData.success)
        {
            product.image = responseData.image_url;
            console.log(product);
            await fetch('http://localhost:4000/addproduct',{
                method:'POST',
                headers:{
                    Accept:'application/json',
                    'Content-Type':'application/json',
                },
                body:JSON.stringify(product),
            }).then((resp)=>resp.json()).then((data)=>{
              data.success?alert("Product Added"):alert("Failed")
            })
        }
    }

    return (
      <div className='add-product'>
          <div className="addproduct-itemfield">
              <p>Product Category</p>
              <select value={productDetails.seafood} onChange={changeHandler} name="seafood" className='add-product-selector'>
                  <option value="Fish">Fish</option>
                  <option value="Shellfish">Shellfish</option>
                  <option value="Cephalopods">Cephalopods</option>
                  <option value="Echinoderms">Echinoderms</option>
             {/*     <option value="Tunicates">Tunicates</option>    */}
                  <option value="Roe">Roe</option>   
              </select>
          </div>
          <div className="addproduct-itemfield">
              <p>Name</p>
              <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Type here' />
          </div>
          <div className="addproduct-price">
              <div className="addproduct-itemfield">
                  <p>Price per kg</p>
                  <input value={productDetails.price_kg} onChange={changeHandler} type="number" name="price_kg" placeholder='Type here' />
              </div>
              <div className="addproduct-itemfield">
                  <p>mm in size</p>
                  <input value={productDetails.gram_pack} onChange={changeHandler} type="number" name="gram_pack" placeholder='Type here' />
              </div>
              <div className="addproduct-itemfield">
                  <p>QTY KG</p>
                  <input value={productDetails.qty_kg} onChange={changeHandler} type="number" name="qty_kg" placeholder='Type here' />
              </div>  
          </div>

          <div className="addproduct-itemfield">
              <label htmlFor="file-input">
                  <img src={image ? URL.createObjectURL(image) : upload_area} className='addproduct-thumbnail-img' alt="" />
              </label>
              <input onChange={imageHandler} type="file" name='image' id='file-input' hidden />
          </div>
          <button onClick={Add_Product} className='addproduct-btn'>ADD</button>
      </div>
  )
}

export default AddProduct
