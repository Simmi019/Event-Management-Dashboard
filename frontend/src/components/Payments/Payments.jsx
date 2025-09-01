import React from "react";

const Payments = () => {
  const loadRazorpay = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    const res = await loadRazorpay("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Razorpay SDK failed to load. Check your connection.");
      return;
    }

    const options = {
      key: "rzp_test_1a2b3c4d5e6f7g",
      currency: "INR",
      amount: 50000, // in paise = ₹500.00
      name: "Event Booking",
      description: "Test transaction for event booking",
      image: "https://your-logo-url.com/logo.png",
      handler: function (response) {
        alert("Payment successful!");
        console.log(response);
        // Optionally, send payment info to your backend here
      },
      prefill: {
        name: "Vendor/Client Name",
        email: "customer@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#6366f1",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Payment Gateway</h2>
        <p className="text-gray-600 mb-4">
          Click below to complete your event booking payment of ₹500.
        </p>
        <button
          onClick={handlePayment}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg text-lg transition"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default Payments;
