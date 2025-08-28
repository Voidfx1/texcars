import { useSelector, useDispatch } from 'react-redux';
import { ASSETS } from '../assets';
import { InputNumber } from 'antd';
import { RiDeleteBin5Line, RiHeart2Line } from 'react-icons/ri';
import { removeFromCart, changeCartQuantity } from '../features/reducers/CartSlice';

export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, value) => {
    dispatch(changeCartQuantity({ id, quantity: value }));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart({ id }));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <main className='space-y-10'>
      <section className="relative px-4 h-[40vh] bg-primary">
        <img src={ASSETS['lamborghini_ash_car']} alt="Contact Us" className="opacity-40 absolute top-0 left-0 h-full w-full object-cover object-center" />
      </section>

      <section className="px-10">
        <div className="container mx-auto grid md:grid-cols-3 gap-4">
          
          <aside className="md:col-span-2 divide-y divide-slate-50 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center py-3 px-4 md:px-6">
              <h3 className="text-lg md:text-xl font-semibold">Shopping Cart</h3>
              <p className="text-text text-xs font-light">{cart.length} items</p>
            </div>

            {cart.length === 0 ? (
              <p className="p-6 text-center text-gray-500">Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <figure key={item.id} className="py-4 px-4 flex gap-4 text-text">
                  <div className="w-16 h-16 rounded-sm overflow-hidden bg-primary">
                    <img src={item.image || ASSETS['lamborghini_ash_car']} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="relative py-2 flex-1">
                    <h3 className="text-primary/80 text-sm md:text-base font-medium">{item.name}</h3>
                    <p className="text-text text-xs">Price: ${item.price}</p>
                  </div>
                  <div className="relative space-y-1 flex flex-col items-start">
                    <InputNumber
                      min={1}
                      value={item.quantity}
                      onChange={(value) => handleQuantityChange(item.id, value)}
                      className='max-w-16'
                    />
                    <p
                      className="mt-2 text-text text-xs font-medium flex items-center gap-2 cursor-pointer"
                      onClick={() => handleRemove(item.id)}
                    >
                      <RiDeleteBin5Line /> Remove
                    </p>
                    <p className="text-text text-xs font-medium flex items-center gap-2 cursor-pointer">
                      <RiHeart2Line /> Save for later
                    </p>
                  </div>
                  <p className="text-primary/80 text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                </figure>
              ))
            )}
          </aside>

          <aside className="bg-white p-6 rounded-lg shadow-md h-fit space-y-6">
            <h3 className="text-lg font-semibold">Order summary</h3>
          
            <div className="flex justify-between text-sm">
              <p>Item subtotal ({cart.length})</p>
              <p className="font-medium">${subtotal.toFixed(2)}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Delivery</p>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="delivery" defaultChecked />
                Free - Standard delivery
              </label>
              <p className="ml-6 text-xs text-gray-500">Shipment may take 5-6 business days.</p>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="delivery" />
                $7.99 - Express delivery
              </label>
              <p className="ml-6 text-xs text-gray-500">Shipment may take 2-3 business days.</p>
            </div>

            <div className="flex justify-between text-sm">
              <p>Estimated tax</p>
              <p>--</p>
            </div>

            <div className="flex justify-between text-base font-semibold">
              <p>Total</p>
              <p>${subtotal.toFixed(2).toLocaleString()}</p>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
              Checkout
            </button>
            <button className="w-full border border-gray-300 py-2 rounded-md flex justify-center items-center gap-2">
              <img src="https://www.paypalobjects.com/webstatic/mktg/Logo/pp-logo-100px.png" alt="PayPal" className="h-5" />
              PayPal
            </button>

            <div>
              <input
                type="text"
                placeholder="Promo code?"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
