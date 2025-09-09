import { useCart } from "../context/CartContext";
import laptop from '../images/laptop-dell-plus-db16255nt-ice-bl-fpr-gallery-5.webp';
import mobile from '../images/photo-1560617544-b4f287789e24.webp'
import earbuds from '../images/wireless-earbuds-with-neon-cyberpunk-style-lighting_23-2151074306.webp';
import computer from  '../images/work-desk-with-computer-cup-with-pens-pencils-against-white-wall_181624-46591.webp';
const PRODUCTS =[
    {id:1, name:"laptop",model:"m15",Date:"2024-12-09",images:laptop} ,
    {id:2, name:"Mobile",model:"t69",Date:"1990-23-09",images:mobile} ,
    {id:3, name:"Earbuds",model:"545",Date:"2003-04-9",images:earbuds} ,
    {id:4, name:"computer",model:567,Date:"1947-09-21",images:computer} ,
    {id:5, name:"laptop",model:"m15",Date:"2024-12-09",images:laptop} ,
    {id:6, name:"Mobile",model:"t69",Date:"1990-23-09",images:mobile} ,
    {id:7, name:"Earbuds",model:"545",Date:"2003-04-9",images:earbuds} ,
    {id:8, name:"computer",model:567,Date:"1947-09-21",images:computer} ,
    
    ];

    export default function Products(){
        const { addCart} =useCart();

        return (
            <div className="container">
                    <div className="row">
                        {PRODUCTS.map((p)=>(
                        
                    <div className="col-md-4" key={p.id}>
                            <div className="card" >
                                <div className="card-header">
                                    <h4>{p.name}</h4>
                                </div>
                                <div className="card-body">
                                    <img src={p.images} alt="sample imag" width="200px" height="200px"></img>
                                    <p>{p.model}</p>
                                    <p>{p.Date}</p>
                                    <button className="btn btn-primary" onClick={()=>addCart(p)}>Add To Cart</button>
                                </div>
                            </div>
                            </div>
                

                        ))}
                        </div>
                    
                
            </div>
        );
    }