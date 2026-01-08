// Header.js
import React from 'react';
import './header.scss';
import { Link } from 'react-router-dom';

const Header = () => {

  return (
    <header className='header'>
      <div className='wrapper'>
        <div className='top_header'>
          <Link to={"/"}>E-Cart</Link>
          <h5 className="btn btn-warning">Cart Items Total Price = 0</h5>
          <Link to={"/cart"} className="right">
            <button type="button" className="btn btn-primary position-relative">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">0
                <span className="visually-hidden">unread messages</span>
              </span>
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};
export default Header;
