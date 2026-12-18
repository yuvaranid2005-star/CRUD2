import { useState } from "react";
import AddProcduct from "./AddProcduct"
import ProductList from "./ProductList"
import EditProduct from "./EditProduct";
import "./App.css";

function App() {
  const initialusers = ([{ id: 1, productname: "Laptop", price: 50000, quantity: 2, category: "Electronic" },
  { id: 2, productname: "Mobile", price: 20000, quantity: 5, category: "Electronic" }
  ]);
  const [products, setProducts] = useState(initialusers)
  const add = (product) => {
    product.id = products.length + 1;
    setProducts([...products, product])
  }

  const deleteproduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  }
  const [edit, setEdit] = useState(false);
  const initialUsers = { id: null, productname: "", price: "", quantity: "", category: "" }
  const [currentproduct, setCurrentproduct] = useState(initialUsers);
  const editRow = (product) => {
    setEdit(true);
    setCurrentproduct({ id: product.id, productname: product.productname, price: product.price, quantity: product.quantity, category: product.category });
  }
  const updateProduct = (id, updatedProduct) => {
    setProducts(
      products.map((product) =>product.id === id ? updatedProduct : product)
    );

    setEdit(false);
  };

  return (

    <div className="container">
      <h1 className="heading">Product Management</h1>
      {edit ? (
        <>
          <h2 className="form-heading">Edit Product</h2>
         <EditProduct
          key={currentproduct.id}
            currentProduct={currentproduct}
            updateProduct={updateProduct}
          />
        </>
      ) : (
        <AddProcduct add={add} />
      ) }
      <ProductList view={products} delete={deleteproduct} edit={editRow} />


    </div>
  )
}

export default App
