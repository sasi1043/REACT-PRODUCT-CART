
import { useCart } from '../context/CartContext'

export default function CartView() {

    const {cart,RemoveFromcart}=useCart();

  return (
    <div>
      <h3>Cart</h3>
      {/*ternary operato */}
      {cart.length ===0?(
        <p>Your cart is empty</p>
      ):(
        <div className="row">
                        {cart.map((p)=>(
                    <div className="col-md-4" key={p.id}>
                            <div className="card" >
                                <div className="card-header">
                                    <h4>{p.name}</h4>
                                </div>
                                <div className="card-body">
                                    <img src={p.images} alt="sample imag" width="200px" height="200px"></img>
                                    <p>{p.model}</p>
                                    <p>{p.Date}</p>
                                    <button className="btn btn-primary" onClick={()=>RemoveFromcart(p.id)}>Remove </button>
                                </div>
                            </div>
                            </div>
                

                        ))}
                        </div>
  )
}
    </div>
  )
}
