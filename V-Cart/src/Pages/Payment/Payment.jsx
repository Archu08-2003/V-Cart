import React, { useContext } from "react";
import { CartContext } from "../../Contexts/CartContext";
import { useNavigate } from "react-router-dom";
import StoreNavbar from "../../Components/Navbar/StoreNavbar";
import { motion } from "framer-motion";

function Payment() {
  const { cartItems, getTotalPrice } = useContext(CartContext);
  const navigate = useNavigate();

  const handleConfirmPayment = () => {
    alert("Redirecting to Razorpay Payment Gateway...");
    // later you can integrate Razorpay here
    navigate("/success");
  };

  return (
    <>
      <StoreNavbar />

      {/* Background */}
      <div
        className="min-vh-100 py-5"
        style={{
          background: "linear-gradient(135deg, #74ABE2, #5563DE)",
          color: "white",
        }}
      >
        <div className="container py-4">
          <h2 className="text-center fw-bold mb-4">💳 Secure Checkout</h2>

          <div className="row justify-content-center">
            {/* Payment Section */}
            <div className="col-lg-7 mb-4">
              <motion.div
                className="card p-4 shadow-lg border-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h5 className="fw-bold mb-3 text-dark">Select Payment Method</h5>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="upi"
                    defaultChecked
                  />
                  <label className="form-check-label" htmlFor="upi">
                    🟢 UPI (Google Pay, PhonePe, Paytm)
                  </label>
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="card"
                  />
                  <label className="form-check-label" htmlFor="card">
                    💳 Credit / Debit Card
                  </label>
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="cod"
                  />
                  <label className="form-check-label" htmlFor="cod">
                    🏠 Cash on Delivery (COD)
                  </label>
                </div>

                <hr />

                <h6 className="fw-bold text-dark mb-3">Enter UPI ID / Card Details</h6>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Enter UPI ID or Card Number"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-success w-100 fw-bold py-2"
                  onClick={handleConfirmPayment}
                >
                  Proceed to Pay ₹{getTotalPrice()}
                </motion.button>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="col-lg-4">
              <motion.div
                className="card p-4 shadow-lg border-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h5 className="fw-bold mb-3 text-dark">🛍️ Order Summary</h5>
                <div className="overflow-auto" style={{ maxHeight: "250px" }}>
                  {cartItems.map((item) => (
                    <div
                      key={`${item.id}-${item.color}-${item.size}`}
                      className="d-flex align-items-center mb-3"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        width="60"
                        height="60"
                        className="rounded me-3"
                      />
                      <div>
                        <p className="mb-1 fw-semibold text-dark">{item.title}</p>
                        <p className="mb-0 text-muted">
                          ₹{item.price} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold text-dark">
                  <span>Total</span>
                  <span>₹{getTotalPrice()}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Payment;
