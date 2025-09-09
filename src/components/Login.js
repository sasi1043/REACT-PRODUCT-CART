import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/Theme';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { IconButton } from '@mui/material';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';
import { useCart } from '../context/CartContext';
import Products  from "./Products";
import CartView from "./CartView";



export default function Login() {
    //From shared box we take 
    // user -who is loggged in - null if nobody logged in
    //login- function to set user
    //logout- function to clear user
    const [view,setView]=useState("products");
    const {user,login,logout}=useAuth();
    const {cart}=useCart();

    const {theme,toggleTheme}=useTheme();

    //local State variable to capture the usr name
    const[name,setName]=useState("");

    //for toggleTheme
    const appStyle ={
      background :theme==="light"?"#fff":"#333",
      color:theme==="light"?"#333":"#fff",
      minHeight: "100vh",
      padding:'20px'
    };




    if(user){
        return(<>
        <Navbar className=" bg-dark text-white"> 
          <Container> 
            <Navbar.Brand href="#home" className='text-white'>ADD TO CART</Navbar.Brand> 
            <Navbar.Toggle /> <Navbar.Collapse className="justify-content-end"> 
              <Navbar.Text> 
                <IconButton style={{color:"white"}} >
                  <Badge badgeContent={cart.length} color="primary"><ShoppingCartIcon onClick={()=>setView("view")}/></Badge>
                  
                  </IconButton> 
                
                  </Navbar.Text> 
                  </Navbar.Collapse> 
                  <Navbar.Text> 
                    <IconButton> 
                      <Button variant="contained" style={{backgroundColor:"white",color:"black",marginRight:"10px"}} onClick={toggleTheme}>Toggle</Button> 
                      <Button variant="contained" style={{backgroundColor:"white",color:"black"}} onClick={logout}>Logout</Button> 
                      </IconButton> 
                      </Navbar.Text> 
                      </Container> 
                      </Navbar> 
            <div style={appStyle}>
                  <h1>Hi ,{user}!</h1>
                  <div>
            <button onClick={()=>setView("products")}>Products</button>

            {view ==="products"?<Products/>:<CartView/>}
        </div>
                </div>
                </>
        )
    }


  return (
    <div style={appStyle}>
      <input type='text' placeholder='Enter your name' value={name} onChange={(e)=>setName(e.target.value)}></input>
      <button onClick={()=>login(name)}>Login</button>
      <button onClick={toggleTheme}>Toggle button</button>
      
    </div>
    
  )
}
