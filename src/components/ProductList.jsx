// src/components/ProductList.jsx
import React from "react";
import useFetch from "../hooks/useFetch";
import "./ProductList.css";

const ProductList = () => {
  const {
    data: products,
    loading,
    error,
  } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) {
    return <div className="status">Loading products...</div>;
  }

  if (error) {
    return <div className="status error">Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Product List</h1>

      <div className="grid">
        {products?.slice(0, 14).map((product) => (
          <div className="card" key={product.id}>
            <img src={product.images[0]} alt={product.title} />
            <h3>{product.title}</h3>
            <p>₹ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
