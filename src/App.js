import React, { useState } from 'react';
import './App.css';

const TICKET_PRICE = 1000;
const LIFE_JACKET_PRICE = 100;
const GST_RATE = 0.18;

const COUPONS = {
  NEW10: { minTravellers: 2, discount: 100 },
  NEW20: { minTravellers: 4, discount: 200 }
};

function App() {
  const [travellers, setTravellers] = useState([
    { id: 1, name: '', contact: '', email: '', thumbprintCaptured: false }
  ]);
  const [travelDate, setTravelDate] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const addTraveller = () => {
    setTravellers([
      ...travellers,
      { id: Date.now(), name: '', contact: '', email: '', thumbprintCaptured: false }
    ]);
  };

  const removeTraveller = (id) => {
    if (travellers.length > 1) {
      setTravellers(travellers.filter(t => t.id !== id));
    }
  };

  const updateTraveller = (id, field, value) => {
    setTravellers(travellers.map(t =>
      t.id === id ? { ...t, [field]: value } : t
    ));
    // Clear error for this field
    if (errors[`${id}-${field}`]) {
      setErrors({ ...errors, [`${id}-${field}`]: '' });
    }
  };

  const handleThumbprintCapture = (id) => {
    updateTraveller(id, 'thumbprintCaptured', true);
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate travel date
    if (!travelDate) {
      newErrors.travelDate = 'Travel date is required';
    } else {
      const selectedDate = new Date(travelDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.travelDate = 'Cannot select past dates';
      }
    }

    // Validate travellers
    travellers.forEach((traveller, index) => {
      if (!traveller.name.trim()) {
        newErrors[`${traveller.id}-name`] = `Traveller ${index + 1} name is required`;
      }
      if (!traveller.contact.trim()) {
        newErrors[`${traveller.id}-contact`] = `Traveller ${index + 1} contact number is required`;
      } else if (!/^[0-9]{10}$/.test(traveller.contact.trim())) {
        newErrors[`${traveller.id}-contact`] = 'Contact number must be 10 digits';
      }
      if (!traveller.email.trim()) {
        newErrors[`${traveller.id}-email`] = `Traveller ${index + 1} email is required`;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(traveller.email.trim())) {
        newErrors[`${traveller.id}-email`] = 'Please enter a valid email address';
      }
      if (!traveller.thumbprintCaptured) {
        newErrors[`${traveller.id}-thumbprint`] = `Thumbprint required for traveller ${index + 1}`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculatePricing = () => {
    const numTravellers = travellers.length;
    const ticketTotal = numTravellers * TICKET_PRICE;
    const gst = ticketTotal * GST_RATE;
    const lifeJacketTotal = numTravellers * LIFE_JACKET_PRICE;
    
    let discount = 0;
    const upperCoupon = couponCode.toUpperCase().trim();
    
    if (upperCoupon === 'NEW10' && numTravellers >= COUPONS.NEW10.minTravellers) {
      discount = COUPONS.NEW10.discount;
    } else if (upperCoupon === 'NEW20' && numTravellers >= COUPONS.NEW20.minTravellers) {
      discount = COUPONS.NEW20.discount;
    }
    
    const finalAmount = ticketTotal + gst + lifeJacketTotal - discount;
    
    return {
      numTravellers,
      ticketTotal,
      gst,
      lifeJacketTotal,
      discount,
      finalAmount
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      // In a real application, you would submit to a backend here
      console.log('Form submitted:', { travellers, travelDate, couponCode, pricing: calculatePricing() });
    }
  };

  const pricing = calculatePricing();

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Alert24 Safety Systems</h1>
          <h2>Checkout</h2>
        </header>

        <form onSubmit={handleSubmit} className="checkout-form">
          {/* Travel Date Section */}
          <section className="form-section">
            <h3>Travel Date</h3>
            <div className="form-group">
              <label htmlFor="travelDate">Select Travel Date <span className="required">*</span></label>
              <input
                type="date"
                id="travelDate"
                value={travelDate}
                onChange={(e) => {
                  setTravelDate(e.target.value);
                  if (errors.travelDate) {
                    setErrors({ ...errors, travelDate: '' });
                  }
                }}
                min={today}
                className={errors.travelDate ? 'error' : ''}
              />
              {errors.travelDate && <span className="error-message">{errors.travelDate}</span>}
            </div>
          </section>

          {/* Travellers Section */}
          <section className="form-section">
            <div className="section-header">
              <h3>Traveller Details</h3>
              <button type="button" onClick={addTraveller} className="btn-add">
                + Add Traveller
              </button>
            </div>

            {travellers.map((traveller, index) => (
              <div key={traveller.id} className="traveller-card">
                <div className="traveller-header">
                  <h4>Traveller {index + 1}</h4>
                  {travellers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTraveller(traveller.id)}
                      className="btn-remove"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`name-${traveller.id}`}>
                    Customer Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id={`name-${traveller.id}`}
                    value={traveller.name}
                    onChange={(e) => updateTraveller(traveller.id, 'name', e.target.value)}
                    placeholder="Enter full name"
                    className={errors[`${traveller.id}-name`] ? 'error' : ''}
                  />
                  {errors[`${traveller.id}-name`] && (
                    <span className="error-message">{errors[`${traveller.id}-name`]}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`contact-${traveller.id}`}>
                    Contact Number <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id={`contact-${traveller.id}`}
                    value={traveller.contact}
                    onChange={(e) => updateTraveller(traveller.id, 'contact', e.target.value)}
                    placeholder="Enter 10-digit contact number"
                    maxLength="10"
                    className={errors[`${traveller.id}-contact`] ? 'error' : ''}
                  />
                  {errors[`${traveller.id}-contact`] && (
                    <span className="error-message">{errors[`${traveller.id}-contact`]}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor={`email-${traveller.id}`}>
                    Email Address <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id={`email-${traveller.id}`}
                    value={traveller.email}
                    onChange={(e) => updateTraveller(traveller.id, 'email', e.target.value)}
                    placeholder="Enter email address (e.g., example@email.com)"
                    className={errors[`${traveller.id}-email`] ? 'error' : ''}
                  />
                  {errors[`${traveller.id}-email`] && (
                    <span className="error-message">{errors[`${traveller.id}-email`]}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Thumbprint Capture <span className="required">*</span></label>
                  <div className="thumbprint-section">
                    {traveller.thumbprintCaptured ? (
                      <div className="thumbprint-success">
                        <span className="checkmark">✓</span>
                        <span>Thumbprint Captured</span>
                        <button
                          type="button"
                          onClick={() => updateTraveller(traveller.id, 'thumbprintCaptured', false)}
                          className="btn-reset"
                        >
                          Reset
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleThumbprintCapture(traveller.id)}
                        className="btn-capture"
                      >
                        Capture Thumbprint
                      </button>
                    )}
                    {errors[`${traveller.id}-thumbprint`] && (
                      <span className="error-message">{errors[`${traveller.id}-thumbprint`]}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Coupon Section */}
          <section className="form-section">
            <h3>Coupon Code (Optional)</h3>
            <div className="form-group">
              <label htmlFor="couponCode">Enter Coupon Code</label>
              <input
                type="text"
                id="couponCode"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="e.g., NEW10, NEW20"
                className="coupon-input"
              />
              <div className="coupon-info">
                <p><strong>Available Coupons:</strong></p>
                <ul>
                  <li>NEW10: Rs.100 off (Min 2 travellers)</li>
                  <li>NEW20: Rs.200 off (Min 4 travellers)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Price Summary Section */}
          <section className="form-section price-summary">
            <h3>Price Summary</h3>
            <div className="price-details">
              <div className="price-row">
                <span>Number of Travellers:</span>
                <span className="price-value">{pricing.numTravellers}</span>
              </div>
              <div className="price-row">
                <span>Ticket Total ({pricing.numTravellers} × Rs.1,000):</span>
                <span className="price-value">Rs. {pricing.ticketTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="price-row">
                <span>GST (18% on ticket):</span>
                <span className="price-value">Rs. {pricing.gst.toFixed(2)}</span>
              </div>
              <div className="price-row">
                <span>Life Jacket ({pricing.numTravellers} × Rs.100):</span>
                <span className="price-value">Rs. {pricing.lifeJacketTotal.toLocaleString('en-IN')}</span>
              </div>
              {pricing.discount > 0 && (
                <div className="price-row discount">
                  <span>Discount ({couponCode.toUpperCase()}):</span>
                  <span className="price-value">-Rs. {pricing.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="price-row final">
                <span><strong>Final Payable Amount:</strong></span>
                <span className="price-value"><strong>Rs. {pricing.finalAmount.toFixed(2)}</strong></span>
              </div>
            </div>
          </section>

          {/* Submit Button */}
          <div className="submit-section">
            <button type="submit" className="btn-submit">
              Complete Booking
            </button>
            {submitted && (
              <div className="success-message">
                Booking submitted successfully!
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;

