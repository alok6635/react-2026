import React, { useState } from "react";
import './cart.scss';

const Cart = () => {
  const clearCart = () => {
    console.log("Cart cleared!");
  };

  return (
    <div className="container text-center my-5">
      <div className="card mb-3 text-light text-center">
        <div className="row g-0">
          <div className="col-md-4">
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h5 className="card-title">Title</h5>
              <p className="card-text">Description</p>
              <p className="card-text"><strong>Total Price:</strong> 0</p>
            </div>
          </div>
        </div>
      </div>
      <button className="btn btn-danger" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
