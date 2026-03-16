import React from 'react';

const Product = ({ product }) => {
  return (
    <div className="product">
      <img src={`/images/${product.image}`} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      {/* Add to cart button will be added later */}
    </div>
  );
};

export default Product;