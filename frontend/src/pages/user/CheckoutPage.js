import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { createPaymentIntent, createOrder } from '../../services/api';
import { Shield, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontFamily: "'Jost', system-ui, sans-serif",
      fontSize: '14px',
      color: '#1a1a1a',
      '::placeholder': { color: '#aab7c4' },
    },
    invalid: { color: '#e5424d' },
  },
};

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const shipping = subtotal >= 150 ? 0 : 12;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  const [address, setAddress] = useState({
    fullName: user?.name || '',
    street: '', city: '', state: '', zip: '', country: 'US', phone: '',
  });
  const [step, setStep] = useState(1); // 1: address, 2: payment
  const [processing, setProcessing] = useState(false);

  const handleAddressChange = (e) => setAddress(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validateAddress = () => {
    const required = ['fullName', 'street', 'city', 'state', 'zip'];
    return required.every(k => address[k].trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);

    try {
      const { data: { clientSecret, id: paymentIntentId } } = await createPaymentIntent(total);

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { name: address.fullName, phone: address.phone },
        },
      });

      if (result.error) {
        toast.error(result.error.message);
        setProcessing(false);
        return;
      }

      if (result.paymentIntent.status === 'succeeded') {
        const orderData = {
          items: items.map(i => ({
            product: i.product._id,
            name: i.product.name,
            image: i.product.images?.[0],
            price: i.product.price,
            size: i.size,
            color: i.color,
            quantity: i.quantity,
          })),
          shippingAddress: address,
          paymentInfo: { stripePaymentIntentId: paymentIntentId, status: 'paid' },
          subtotal, shippingCost: shipping, tax, total,
          isPaid: true,
        };

        const { data: order } = await createOrder(orderData);
        clearCart();
        navigate(`/order-confirmation/${order._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  const inputClass = "w-full border border-gray-200 px-4 py-3 text-sm font-body focus:outline-none focus:border-dark transition-colors bg-white";

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-in">
      <h1 className="text-4xl font-sans font-light mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left: Form */}
        <div className="lg:col-span-3">
          {/* Step indicator */}
          <div className="flex items-center gap-4 mb-10">
            {['Shipping', 'Payment'].map((label, i) => (
              <React.Fragment key={label}>
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-body ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-dark text-white' : 'bg-gray-200 text-gray-400'}`}>
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs tracking-widest uppercase font-body ${step === i + 1 ? 'text-dark' : 'text-gray-400'}`}>{label}</span>
                </div>
                {i === 0 && <div className={`flex-1 h-px ${step > 1 ? 'bg-dark' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Shipping Address</h2>
              <input name="fullName" value={address.fullName} onChange={handleAddressChange} placeholder="Full Name *" className={inputClass} required />
              <input name="phone" value={address.phone} onChange={handleAddressChange} placeholder="Phone Number" className={inputClass} />
              <input name="street" value={address.street} onChange={handleAddressChange} placeholder="Street Address *" className={inputClass} required />
              <div className="grid grid-cols-2 gap-4">
                <input name="city" value={address.city} onChange={handleAddressChange} placeholder="City *" className={inputClass} required />
                <input name="state" value={address.state} onChange={handleAddressChange} placeholder="State *" className={inputClass} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input name="zip" value={address.zip} onChange={handleAddressChange} placeholder="ZIP Code *" className={inputClass} required />
                <select name="country" value={address.country} onChange={handleAddressChange} className={inputClass}>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="GB">United Kingdom</option>
                  <option value="AU">Australia</option>
                  <option value="IN">India</option>
                </select>
              </div>
              <button
                onClick={() => { if (validateAddress()) setStep(2); else toast.error('Please fill all required fields'); }}
                className="w-full bg-dark text-white py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors mt-4"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm tracking-widest uppercase font-body font-medium">Payment Details</h2>
                <button type="button" onClick={() => setStep(1)} className="text-xs font-body text-gray-400 underline">Edit address</button>
              </div>

              {/* Address summary */}
              <div className="bg-gray-50 p-4 text-sm font-body text-gray-600">
                <p className="font-medium text-dark">{address.fullName}</p>
                <p>{address.street}, {address.city}, {address.state} {address.zip}</p>
                <p>{address.country}</p>
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase font-body text-gray-500 mb-3">Card Details</label>
                <div className="border border-gray-200 px-4 py-4 bg-white focus-within:border-dark transition-colors">
                  <CardElement options={CARD_ELEMENT_OPTIONS} />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Lock size={12} className="text-gray-400" />
                  <p className="text-xs font-body text-gray-400">Payments are secured with 256-bit SSL encryption</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-4 rounded">
                <p className="text-xs font-body text-blue-700 font-medium mb-1">Test Mode — Use these card details:</p>
                <p className="text-xs font-body text-blue-600">Card: 4242 4242 4242 4242 · Exp: Any future date · CVV: Any 3 digits</p>
              </div>

              <button
                type="submit"
                disabled={processing || !stripe}
                className="w-full bg-dark text-white py-4 text-xs tracking-widest uppercase font-body hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <><Shield size={14} /> Pay ${total.toFixed(2)}</>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-gray-50 p-8">
            <h2 className="text-sm tracking-widest uppercase font-body font-medium mb-6">Order Summary</h2>
            <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
              {items.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="relative">
                    <div className="w-16 h-20 overflow-hidden bg-gray-200 flex-shrink-0">
                      <img src={item.product.images?.[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-dark text-white text-xs flex items-center justify-center rounded-full font-body">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-tight line-clamp-2">{item.product.name}</p>
                    <p className="text-xs text-gray-500 font-body mt-1">{item.size} · {item.color}</p>
                    <p className="text-sm font-body font-medium mt-1">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 text-sm font-body">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax</span><span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between font-medium text-base">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage = () => (
  <Elements stripe={stripePromise}>
    <CheckoutForm />
  </Elements>
);

export default CheckoutPage;
