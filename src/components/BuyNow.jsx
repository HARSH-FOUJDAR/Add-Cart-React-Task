import React, { useState } from "react";
import Footer from "./Footer";
import { ToastContainer, toast } from "react-toastify";
const BuyNow = () => {
  const [buy, setBuy] = useState({
    email: "",
    first_name: "",
    Last_Name: "",
    Company: "",
    Addres: "",
    Apartment: "",
    City: "",
    State: "",
    Postal: "",
    Phone: "",
    payment: "",
    delivery: "",
  })

  const handelchange = (e) => {
    const { name, value } = e.target;
    setBuy({ ...buy, [name]: value });
  }


  const handleSubmit = (e) => {
    e.preventDefault(); // page reload prevent
    toast.success("order has been succesfully");
    setBuy({
      email: "",
      first_name: "",
      Last_Name: "",
      Company: "",
      Addres: "",
      Apartment: "",
      City: "",
      State: "",
      Postal: "",
      Phone: "",
      payment: "",
      delivery: "",
    }); // optional: reset form
  };



  return (
    <>
      <div className="max-w-8xl mx-auto p-8 bg-gray-900 text-white  shadow-md">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">Checkout</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Section: Contact & Shipping */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300">
                  Email Address
                  <input
                    type="email"
                    name="email"
                    value={handelchange}
                    placeholder="you@example.com"
                    className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </label>
              </div>
            </div>

            {/* Shipping Info */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <input
                  onChange={handelchange}
                  type="text"
                  value={buy.first_name}
                  name="first_name"
                  placeholder="First Name"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  onChange={handelchange}
                  type="text"
                  name="Last_Name"
                  value={buy.Last_Name}
                  placeholder="Last Name"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  onChange={handelchange}
                  type="text"
                  value={buy.Company}
                  name="Company"
                  placeholder="Company (optional)"
                  className="col-span-2 border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  onChange={handelchange}
                  type="text"
                  value={buy.Addres}
                  name="Addres"
                  placeholder="Address"
                  className="col-span-2 border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="text"
                  name="Apartment"
                  value={buy.Apartment}
                  placeholder="Apartment, suite, etc."
                  className="col-span-2 border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  onChange={handelchange}
                  type="tex"
                  value={buy.City}
                  placeholder="City"
                  name="City"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <select className="border border-gray-300 text-white bg-gray-900  rounded-md px-3 py-2">
                  <option value="">Select State / UT</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Assam">Assam</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Chhattisgarh">Chhattisgarh</option>
                  <option value="Goa">Goa</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Haryana">Haryana</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Manipur">Manipur</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Tripura">Tripura</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
                <input
                  type="text"
                  onChange={handelchange}
                  name="State"
                  value={buy.State}
                  placeholder="State / Province"
                  className="border border-gray-300 rounded-md px-3 py-2"
                  required
                />
                <input
                  type="text"
                  onChange={handelchange}
                  name="Postal"
                  value={buy.Postal}
                  placeholder="Postal Code"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="text"
                  onChange={handelchange}
                  name="Phone"
                  value={buy.Phone}
                  placeholder="Phone"
                  className="col-span-2 border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            </div>

            {/* Delivery Method */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Delivery Method</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:border-blue-500">
                  <div>
                    <p className="font-medium">Standard</p>
                    <p className="text-sm text-gray-300">4–10 business days</p>
                  </div>
                  <span className="font-semibold">$5.00</span>
                  <input type="radio" name="delivery" onChange={handelchange} value={buy.delivery} defaultChecked className="ml-3" />
                </label>
                <label className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:border-blue-500">
                  <div>
                    <p className="font-medium">Express</p>
                    <p className="text-sm text-gray-300">2–5 business days</p>
                  </div>
                  <span className="font-semibold">$16.00</span>
                  <input type="radio" name="delivery" className="ml-3" />
                </label>
              </div>
            </div>

            {/* Payment Section */}
            <div className="flex gap-5">
              <h3 className="text-xl font-semibold mb-4">Payment</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-2">
                  <input type="radio"
                    onChange={handelchange}
                    name="payment"
                    value={buy.payment}
                    defaultChecked />
                  <span>Credit Card</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="payment" />
                  <span>PayPal</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="payment" />
                  <span>eTransfer</span>
                </label>
              </div>
              <br />
              <br />
              <div className="grid grid-cols-2 gap-6 mt-4">
                <input
                  type="text"
                  placeholder="Card Number"
                  className="col-span-2 border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Name on Card"
                  className="col-span-2 border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Expiration (MM/YY)"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            </div>
          </div>

          {/* Right Section: Order Summary */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

            <div className="space-y-4">
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p className="font-medium">$64.00</p>
              </div>
              <div className="flex justify-between">
                <p>Shipping</p>
                <p className="font-medium">$5.00</p>
              </div>
              <div className="flex justify-between">
                <p>Taxes</p>
                <p className="font-medium">$5.52</p>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-semibold">
                <p>Total</p>
                <p>$75.52</p>
              </div>
            </div>

            {/* Confirm Button */}
            <button
        
              type="submit"
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md"
            >
              Confirm Order
            </button>
            <ToastContainer></ToastContainer>
          </div>
        </form>
      </div>
      <Footer></Footer>
    </>

  );
};

export default BuyNow;
