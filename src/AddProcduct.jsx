import { useState } from "react";

const AddProcduct = (props) => {
    const initialUsers = { id: null, productname: "", price: "", quantity: "", category: "" };
    const [addproduct, setAddproduct] = useState(initialUsers);
    const handleChange = (event) => {
        const { name, value } = event.target;
        setAddproduct({ ...addproduct, [name]: value });
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        if (!addproduct.productname || !addproduct.price || !addproduct.quantity || !addproduct.category) return;
        props.add(addproduct);
        setAddproduct(initialUsers);
    };
    return (
        <div>
            <form className="product-form" onSubmit={handleSubmit}>
                <label>Product Name</label>
                <input className="form-input" type="text" name="productname" value={addproduct.productname} onChange={handleChange} />
                <br />
                <label>Price</label>
                <input className="form-input" type="text" name="price" value={addproduct.price} onChange={handleChange} />
                <br />
                <label>Quantity</label>
                <input className="form-input" type="text" name="quantity" value={addproduct.quantity} onChange={handleChange} />
                <br />
                <label>Category</label>
                <input className="form-input" type="text" name="category" value={addproduct.category} onChange={handleChange} />
                <br />
                <button type="submit" >Submit</button>
            </form>
        </div>
    )
}
export default AddProcduct;