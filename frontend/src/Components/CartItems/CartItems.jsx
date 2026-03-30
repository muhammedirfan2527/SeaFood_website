import React, { useContext } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import Swal from 'sweetalert2';

const CartItems = () => {
    const { getTotalCartAmount, all_product, cartItems, removeFromCart, user, clearCart } = useContext(ShopContext);
    const navigate = useNavigate();

    const generatePDF = () => {
        const doc = new jsPDF();

        doc.text("Cart Items Details", 20, 20);

        if(user) {
            doc.text(`Name: ${user.name}`, 20, 30);
            doc.text(`Email: ${user.email}`, 20, 40);
        }

        let yOffset = user ? 60 : 30;
        all_product.forEach((e) => {
            if (cartItems[e.id] > 0) {
                doc.text(`Product: ${e.name}`, 20, yOffset);
                doc.text(`Price: Rs. ${e.price_kg}`, 20, yOffset + 10);
                doc.text(`Quantity: ${cartItems[e.id]}`, 20, yOffset + 20);
                doc.text(`Total: Rs. ${e.price_kg * cartItems[e.id]}`, 20, yOffset + 30);
                yOffset += 40;
            }
        });

        doc.text(`Subtotal: Rs. ${getTotalCartAmount()}`, 20, yOffset);
        doc.text(`Shipping Fee: Free`, 20, yOffset + 10);
        doc.text(`Total: Rs. ${getTotalCartAmount()}`, 20, yOffset + 20);

        doc.save("cart-details.pdf");
    };

    const btn = () => {
        const hasItems = all_product.some(e => cartItems[e.id] > 0);

        if (!hasItems) {
            Swal.fire({
                icon: 'error',
                title: 'No Cart Items',
                text: 'Your cart is empty!',
            });
            return;
        }

        Swal.fire({
            icon: 'success',
            title: 'Paid Successfully!',
            showConfirmButton: false,
            timer: 1500,
        }).then(() => {
            generatePDF();
            clearCart();
        });
    };

    return (
        <div className='cartitems'>
            <div className="cartitems-format-main">
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />
            {all_product.map((e) => {
                if (cartItems[e.id] > 0) {
                    return (
                        <div key={e.id}>
                            <div className="cartitems-format cartitems-format-main">
                                <img src={e.image} alt={e.name} className='carticon-product-icon' />
                                <p>{e.name}</p>
                                <p>{e.price_kg} /-</p>
                                <p>{cartItems[e.id]}</p>
                                <p>{e.price_kg * cartItems[e.id]} /-</p>
                                <img className='cartitems-remove-icon' src={remove_icon} onClick={() => removeFromCart(e.id)} alt="Remove" />
                            </div>
                            <hr />
                        </div>
                    );
                }
                return null;
            })}
            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Totals</h1>
                    <div>
                        <div className="cartitems-total-item">
                            <hr />
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <h3>Total:</h3>
                            <h3>{getTotalCartAmount()} /-</h3>
                        </div>
                    </div>
                    <button onClick={btn}>Pay now</button>
                </div>
            </div>
        </div>
    );
};

export default CartItems;
