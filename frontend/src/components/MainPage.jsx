import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useLocation, useNavigate } from 'react-router';

function MainPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const userId = location.state;
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState({
    Electronics: [],
    Clothing: [],
    Home: [],
    Beauty: [],
    Sports: [],
  });
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get('http://localhost:3000/api/products/getAll');
        setAllProducts(data.data || []);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    })();
  }, []);

  useEffect(() => {
    const searchLower = search.toLowerCase();

    const filtered = {
    Electronics: [],
    Clothing: [],
    Home: [],
    Beauty: [],
    Sports: [],
    };

    allProducts.forEach((product) => {
      const nameMatch = product.name.toLowerCase().includes(searchLower);

      if (nameMatch) {
        if (product.category === 'Electronics') filtered.Electronics.push(product);
        if (product.category === 'Clothing') filtered.Clothing.push(product);
        if (product.category === 'Home') filtered.Home.push(product);
        if (product.category === 'Beauty') filtered.Beauty.push(product);
        if (product.category === 'Sports') filtered.Sports.push(product);
      }
    });

    setFilteredProducts(filtered);
  }, [search, allProducts]);

  const handleBuyNow = async (productId) => {

    if (!userId) {
      alert('User not logged in.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/api/orders/create', {
        product: productId,
        customer: userId,
      });

      console.log("response", res);

      alert('Order placed successfully!');

      const approvalUrl = res.data.approvalUrl;

      if(approvalUrl){
        window.location.href = approvalUrl;
      }
      
    } catch (err) {
      console.error('Order failed:', err);
      alert('Failed to place order.');
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      navigate('/');
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item._id === product._id);
    if (existingItem) {
      setCart(cart.map(item => 
        item._id === product._id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    alert('Product added to cart!');
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item._id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = async () => {
    if (!userId) {
      alert('User not logged in.');
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    try {
      // Calculate total amount for the entire cart
      const totalAmount = parseFloat(getTotalPrice());
      
      // Create cart summary for description
      const cartSummary = cart.map(item => `${item.name} (x${item.quantity})`).join(', ');
      
      const res = await axios.post('http://localhost:3000/api/orders/create', {
        customer: userId,
        cartItems: cart, // Send entire cart
        totalAmount: totalAmount,
        isCartOrder: true,
        description: `Cart Order: ${cartSummary}`,
        paymentMethod: 'paypal'
      });

      console.log("Checkout response", res);

      alert(`Checkout successful! Total: $${getTotalPrice()}`);

      const approvalUrl = res.data.approvalUrl;

      if(approvalUrl){
        // Clear cart after successful order
        setCart([]);
        setShowCart(false);
        window.location.href = approvalUrl;
      }
      
    } catch (err) {
      console.error('Checkout failed:', err);
      console.error('Error response:', err.response?.data);
      alert(`Checkout failed: ${err.response?.data?.message || err.message || 'Please try again.'}`);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-100">
      <div className="flex justify-between items-center mb-6">
        {/* Cart Icon */}
        <div className="relative">
          <button
            onClick={() => setShowCart(!showCart)}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-300 cursor-pointer"
          >
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5H21" />
            </svg>
            Cart ({getTotalItems()})
          </button>
          
          {/* Cart Badge */}
          {getTotalItems() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
              {getTotalItems()}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold text-center flex-1">Product Catalog</h1>
        
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-300 cursor-pointer"
        >
          Logout
        </button>
      </div>

      {/* Cart Dropdown */}
      {showCart && (
        <div className="fixed top-20 left-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-80 max-h-96 overflow-y-auto z-50">
          <h3 className="text-lg font-bold mb-4">Shopping Cart</h3>
          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between items-center border-b py-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                    <p className="text-sm text-green-600">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <div className="mt-4 pt-2 border-t">
                <div className="flex justify-between font-bold">
                  <span>Total: ${getTotalPrice()}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer">
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <div className="mb-8 flex justify-center">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      {['Electronics', 'Clothing', 'Home', 'Beauty', 'Sports'].map((category) => (
        <div key={category} className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 capitalize text-center">{category} Products</h2>
          {filteredProducts[category].length > 0 ? (
            <div className="flex flex-wrap justify-center gap-6 px-4">
              {filteredProducts[category].map((product) => (
                <div
                  key={product._id}
                  className="p-4 bg-white rounded-xl shadow hover:shadow-md transition w-72"
                >
                  <h3 className="text-lg font-bold">{product.name}</h3>
                  <p className="text-gray-600">{product.description}</p>
                  <p className="mt-2 text-green-700 font-semibold">${product.price}</p>
                  <button
                    onClick={() => handleBuyNow(product._id)}
                    className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
                  >
                    Buy Now
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-2 w-full px-4 py-2 bg-orange-300 text-gray-800 rounded hover:bg-orange-400 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center">No products found in this category.</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default MainPage;