import React, { createContext, useContext, useState } from 'react'

//create box for cart
const CartContext=createContext();

//provider function to store and share data toi other components

export function CartProvider({children}){
    //global state
    const[cart,setCart]=useState([]);

    // function to add products in cart
    function addCart(product){
        setCart((prevCart)=>{
            const alreadyInCart=prevCart.some((item)=>item.id===product.id);

            // it returns the previous cart if the new product is already exist in the cart- no need to add new cart value
            if(alreadyInCart) return prevCart;
            return [...prevCart,product]
        })
        //... is a spread function --this function is used to add product if it is not already exist in the ayyar
        

        //remove function - to remove product from the cart
    }
        function RemoveFromcart(id){
            
            setCart((prevCart)=>prevCart.filter((item) => item.id !==id ))
        }
    
    
        return(
          <CartContext.Provider value={{cart,addCart,RemoveFromcart}}>
            {children}
          </CartContext.Provider>
        );
    
}
export function useCart(){

    return useContext(CartContext);
}