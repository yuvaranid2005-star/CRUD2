const ProductList = (props) => {
    return (
        <div>
            <h2>Product List</h2>
            <table className="product-table">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Category</th>
                    </tr>
                </thead>
                <tbody>
                    {props.view.length > 0 ? (
                        props.view.map((view) => (
                            <tr key={view.id}>
                                <td>{view.productname}</td>
                                <td>{view.price}</td>
                                <td>{view.quantity}</td>
                                <td>{view.category}</td>
                                <td><button className="edit-btn" onClick={() => props.edit(view)}>Edit</button>
                                    <button  className="delete-btn" onClick={() => props.delete(view.id)}>Delete</button>
                                </td>
                            </tr>))
                    ) : (
                        <tr>no  data</tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
export default ProductList;