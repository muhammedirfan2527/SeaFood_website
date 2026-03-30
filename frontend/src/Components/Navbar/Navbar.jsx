import React, { useContext, useRef, useState, useEffect } from 'react'
import './Navbar.css'
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'
import nav_dropdown from '../Assets/nav_dropdown.png'

const Navbar = () => {
    const [menu,setMenu] = useState("shop");
    const [username, setUsername] = useState(null);
    const {getTotalCartItems}= useContext(ShopContext);
    const menuRef = useRef();

    useEffect(() => {
        const storedUsername = localStorage.getItem('username');
        console.log("Stored Username: ", storedUsername); // Debugging message
        if (storedUsername) {
          setUsername(storedUsername);
          console.log("Username set in state: ", storedUsername); // Debugging message
        } else {
          console.log("Username not found in local storage"); // Debugging message
        }
      }, []);
      

    const dropdown_toggle = (e) => {
        menuRef.current.classList.toggle('nav-menu-visible');
        e.target.classList.toggle('open');
    }

    return (
        <div className='navbar'>
            <div className="nav-logo">
                <p>SHOPPER</p>
            </div>
            <img className='nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="" />
            <ul ref={menuRef} className="nav-menu">
                <li onClick={()=>{setMenu("shop")}}><Link style={{ textDecoration:'none'}} to='/'>All</Link>{menu==="shop"?<hr />:<></>}</li>
                <li onClick={()=>{setMenu("Fish")}}><Link style={{ textDecoration:'none'}} to='/Fish'>Fish</Link>{menu==="Fish"?<hr />:<></>}</li>
                <li onClick={()=>{setMenu("Shellfish")}}><Link style={{ textDecoration:'none'}} to="Shellfish">Shellfish</Link>{menu==="Shellfish"?<hr />:<></>}</li>
                <li onClick={()=>{setMenu("Cephalopods")}}><Link style={{ textDecoration:'none'}} to='/Cephalopods'>Cephalopods</Link>{menu==="Cephalopods"?<hr />:<></>}</li>
                <li onClick={()=>{setMenu("Echinoderms")}}><Link to='/Echinoderms'>Echinoderms</Link>{menu==="Echinoderms"?<hr/>:<></>}</li>
            {/*    <li onClick={()=>{setMenu("Tunicates")}}><Link to='/Tunicates'>Tunicates</Link>{menu==="Tunicates"?<hr/>:<></>}</li>     */}
             {/*   <li onClick={()=>{setMenu("Roe")}}><Link to='/Roe'>Roe</Link>{menu==="Roe"?<hr/>:<></>}</li>   */}
            </ul>
            <div className="nav-login-cart">
            {localStorage.getItem('auth-token') ? (
            <>
                {username ? <span>Welcome, {username}</span> : <span>Welcome, Guest</span>}
                <button onClick={() => {
                localStorage.removeItem('auth-token');
                localStorage.removeItem('username');
                window.location.replace('/');
                }}>Logout</button>
            </>
            ) : (
            <Link to='/login'><button>Login</button></Link>
            )}
            <Link to='/cart'><img src={cart_icon} alt="Cart" /></Link>
            <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
    </div>
    )
}

export default Navbar
