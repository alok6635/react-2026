import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import axios from "axios";
import './product.scss';

const Product = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setList(response.data);
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <div className='container my-5'>
        <div className='row'>
          {list.map((item) => (
            <div className='col-lg-4 col-md-6 text-center' key={item.id}>
              <div className="card py-3">
                <Link to={`/product/${item.id}`} className="product_details">
                  <img src={item.image} className="card-img-top" alt={item.title} />
                </Link>
                <div className="card-body">
                  <h5><strong>Total Price : </strong>{item.price}</h5>
                  <h5><strong>Category : </strong>{item.category}</h5>
                  <button className="btn btn-warning">Add to Cart </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Product;
