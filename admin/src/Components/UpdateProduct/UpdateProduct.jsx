import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './UpdateProduct.css';
import upload_area from '../../assets/upload_area.svg';

const UpdateProduct = () => {
    const { id } = useParams();  // Access the route parameter
    const [image, setImage] = useState(null);
    const navigate = useNavigate();
    const [productDetails, setProductDetails] = useState({
        id: id,
        seafood: "Fish",
        name: "",
        price_kg: "",
        gram_pack: "",
        qty_kg: "",
        image: ""
    });

    const updateProduct = async () => {
        let dataObj;
        let product = { ...productDetails };

        if (image) {
            let formData = new FormData();
            formData.append('product', image);

            await fetch(`http://localhost:4000/upload`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                },
                body: formData,
            })
                .then((resp) => resp.json())
                .then((data) => { dataObj = data })
                .catch((error) => console.error('Error uploading image:', error));

            if (dataObj && dataObj.success) {
                product.image = dataObj.image_url;
            } else {
                alert("Image upload failed");
                return;
            }
        }

        await fetch(`http://localhost:4000/updateproduct`, {
            method: 'PUT',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        })
            .then((resp) => resp.json())
            .then((data) => {
                if (data.success) {
                    alert("Updated!");
                    navigate('/listproduct');
                } else {
                    alert("Update failed");
                }
            })
            .catch((error) => console.error('Error updating product:', error));
    }

    const changeHandler = (e) => {
        const { name, value } = e.target;
        setProductDetails({ ...productDetails, [name]: value });
    }

    const imageHandler = (e) => {
        setImage(e.target.files[0]);
    }

    useEffect(() => {
        // Fetch the product details to pre-fill the form
        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:4000/allproducts`);
                const products = await response.json();
                const product = products.find(p => p.id === parseInt(id));
                if (product) {
                    setProductDetails(product);
                }
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        }
        fetchProduct();
    }, [id]);

    return (
        <div className='add-product'>
            <div className="addproduct-itemfield">
                <p>Product Category</p>
                <select value={productDetails.seafood} onChange={changeHandler} name="seafood" className='add-product-selector'>
                    <option value="Fish">Fish</option>
                    <option value="Shellfish">Shellfish</option>
                    <option value="Cephalopods">Cephalopods</option>
                    <option value="Echinoderms">Echinoderms</option>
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
                    <input value={productDetails.gram_pack} onChange={changeHandler} type="text" name="gram_pack" placeholder='Type here' />
                </div>
                <div className="addproduct-itemfield">
                    <p>QTY </p>
                    <input value={productDetails.qty_kg} onChange={changeHandler} type="number" name="qty_kg" placeholder='Type here' />
                </div>     
            </div>

            <div className="addproduct-itemfield">
                <label htmlFor="file-input">
                    <img src={image ? URL.createObjectURL(image) : upload_area} className='addproduct-thumbnail-img' alt="Product Thumbnail" />
                </label>
                <input onChange={imageHandler} type="file" name='image' id='file-input' hidden />
            </div>
            <button onClick={updateProduct} className='addproduct-btn'>UPDATE</button>
        </div>
    );
};

export default UpdateProduct;
