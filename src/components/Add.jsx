import React, { useState } from "react";
import axios from "axios";


function Add() {
  const [product, setProduct] = useState({
    title: "",
    image: "",
    price: "",
    rating: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    axios.post("https://fakestoreapi.com/products", product)
      .then((res) => {
        alert("Product Added Successfully!");
        console.log(res.data);
        setProduct({ title: "", image: "", price: "", rating: "" });
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2 className="mb-4">Add Product</h2>
      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light">
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={product.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL</label>
          <input
            type="text"
            className="form-control"
            name="image"
            value={product.image}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rating</label>
          <input
            type="number"
            step="0.1"
            max="5"
            className="form-control"
            name="rating"
            value={product.rating}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">Add Product</button>
      </form>
    </div>
  );
}

export default Add;