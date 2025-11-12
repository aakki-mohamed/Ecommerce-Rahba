import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
  });

  // ✅ دالة لتحميل الكارت من localStorage
  const loadCart = () => {
    const storedCart = JSON.parse(localStorage.getItem('rahba_cart')) || [];
    const cartWithQty = storedCart.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }));
    setCart(cartWithQty);
  };

  // تحميل الكارت عند الدخول للصفحة
  useEffect(() => {
    loadCart();
  }, []);

  const totalPrice = cart.reduce((acc, item) => acc + (item.price || 0) * (item.quantity || 1), 0);

  const updateQuantity = (id, change) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return { ...item, quantity: newQty > 0 ? newQty : 1 };
      }
      return item;
    });
    setCart(updatedCart);
    localStorage.setItem('rahba_cart', JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem('rahba_cart', JSON.stringify(updatedCart));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.address || !form.phone) {
      alert('⚠️ Please fill in all fields before confirming your order.');
      return;
    }

    if (cart.length === 0) {
      alert('🛒 Your cart is empty!');
      return;
    }

    alert(
      `✅ Thank you ${form.name} , Your order has been confirmed.\nTotal: ${totalPrice.toFixed(
        2
      )} DH\nPayment: Cash on Delivery`
    );

    localStorage.removeItem('rahba_cart');
    setCart([]);
    setIsSubmitted(true);
  };

  return (
    <>
      <Header />
      <div className='min-h-screen bg-background/50 p-8 mt-16'>
        <h1 className='text-3xl font-bold text-primary mb-8 flex items-center gap-2'>
          Your Cart 🛍️
        </h1>

        {cart.length === 0 && !isSubmitted && (
          <p className='text-muted-foreground'>
            Your cart is empty. Add some products to continue.
          </p>
        )}

        {!isSubmitted && cart.length > 0 && (
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
            {/* 🧺 Products Section */}
            <div>
              <h2 className='text-xl font-semibold mb-4'>Your Products</h2>
              <div className='space-y-4'>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className='flex flex-col sm:flex-row items-center justify-between bg-white shadow-md rounded-lg p-4 transition hover:shadow-lg'
                  >
                    <div className='flex items-center gap-4'>
                      <img
                        src={item.image}
                        alt={item.name}
                        className='w-20 h-20 object-cover rounded-md'
                      />
                      <div>
                        <h3 className='font-semibold text-lg'>{item.name}</h3>
                        <p className='text-sm text-muted-foreground'>{item.price} DH</p>
                      </div>
                    </div>

                    {/* 🔢 Quantity Controls */}
                    <div className='flex items-center gap-3 mt-3 sm:mt-0'>
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className='px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition'
                      >
                        -
                      </button>
                      <span className='font-medium'>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className='px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition'
                      >
                        +
                      </button>
                    </div>

                    {/* 🗑️ Trash Icon (Delete) */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className='text-red-500 hover:text-red-600 transition transform hover:scale-110 mt-2 sm:mt-0'
                      title='Remove item'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        className='w-5 h-5'
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M10 3h4a1 1 0 011 1v1H9V4a1 1 0 011-1z'
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {/* 💰 Total */}
              <div className='mt-6 bg-white p-4 rounded-lg shadow'>
                <div className='flex justify-between text-lg font-semibold'>
                  <span>Total:</span>
                  <span className='text-primary'>{totalPrice.toFixed(2)} DH</span>
                </div>
              </div>
            </div>

            {/* 🧾 User Info */}
            <div>
              <h2 className='text-xl font-semibold mb-4'>Your Information</h2>
              <form onSubmit={handleSubmit} className='bg-white shadow-lg rounded-lg p-6 space-y-5'>
                <div>
                  <label className='block text-sm font-medium text-muted-foreground'>
                    Full Name
                  </label>
                  <input
                    type='text'
                    name='name'
                    value={form.name}
                    onChange={handleChange}
                    className='w-full border border-border rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-primary'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-muted-foreground'>
                    Email Address
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={form.email}
                    onChange={handleChange}
                    className='w-full border border-border rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-primary'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-muted-foreground'>Address</label>
                  <textarea
                    name='address'
                    value={form.address}
                    onChange={handleChange}
                    className='w-full border border-border rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-primary'
                  ></textarea>
                </div>

                <div>
                  <label className='block text-sm font-medium text-muted-foreground'>
                    Phone Number
                  </label>
                  <input
                    type='tel'
                    name='phone'
                    value={form.phone}
                    onChange={handleChange}
                    className='w-full border border-border rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-primary'
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground">
                    Taya (Measurements) <span className="text-xs text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    type="text"
                    name="taya"
                    onChange={handleChange}
                    className="w-full border border-border rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-primary"
                  />
                </div>

                <button
                  type='submit'
                  className='w-full bg-primary text-white py-3 rounded-md hover:bg-primary/90 transition'
                >
                  Confirm Order
                </button>
              </form>
            </div>
          </div>
        )}

        {isSubmitted && (
          <div className='bg-white shadow-lg rounded-lg p-10 text-center max-w-lg mx-auto'>
            <h2 className='text-2xl font-bold text-primary mb-4'>🎉 Thank You for Your Order!</h2>
            <p className='text-muted-foreground mb-4'>
              We’ve received your information and will contact you soon for delivery details.
            </p>
            <p className='text-sm text-muted-foreground'>
              Payment Method:{' '}
              <span className='font-semibold text-primary'>{paymentMethod.toUpperCase()}</span>
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
