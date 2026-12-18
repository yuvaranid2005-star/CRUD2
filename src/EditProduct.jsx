import { useState } from "react";

const EditProduct = (props) => {
    const [editproduct, setEditproduct] = useState(props.currentProduct);
    const handleChange =(event)=>{
        const{name,value}=event.target
         setEditproduct({ ...editproduct, [name]: value });
    }
     const handleSubmit = (event) => {
        event.preventDefault();
       if(!editproduct.productname || !editproduct.price || !editproduct.quantity || !editproduct.category)return
        props.updateProduct(editproduct.id, editproduct);
    };
    return (
        <div>
            <form className="product-form" onSubmit={handleSubmit}>
                <label>Product Name</label>
                <input className="form-input" type="text"  name="productname" value={editproduct.productname} onChange={handleChange}/>
                <br />
                <label>Price</label>
                <input className="form-input" type="text"  name="price" value={editproduct.price} onChange={handleChange}/>
                <br />
                <label>Quantity</label>
                <input className="form-input" type="text"  name="quantity" value={editproduct.quantity} onChange={handleChange}/>
                <br />
                <label>Category</label>
                <input className="form-input" type="text"  name="category" value={editproduct.category} onChange={handleChange}/>
                <br />
                <button type="submit">Update</button>
            </form>
        </div>
    )
}
export default EditProduct;