import React, { useState } from "react";
import { ArrowLeft, Star, Clock, Truck, X } from "lucide-react";
import { Restaurant, MenuItem } from "../types";
import MenuItemCard from "./MenuItemCard";

interface RestaurantMenuProps {
  restaurant: Restaurant;
  menuItems: MenuItem[];
  onBack: () => void;
}

const RestaurantMenu: React.FC<RestaurantMenuProps> = ({
  restaurant,
  menuItems,
  onBack,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<
    "checkout" | "confirm" | "success"
  >("checkout");
  const [address, setAddress] = useState("");

  const categories = [
    "all",
    ...Array.from(new Set(menuItems.map((item) => item.category))),
  ];

  const filteredItems =
    selectedCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const useCurrentLocation = () => {
    setAddress("📍 Your current location (auto-detected)");
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Restaurant Header */}
      <div className="bg-white shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to restaurants</span>
            </button>

            <div className="flex flex-col md:flex-row md:items-center md:space-x-6">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full md:w-32 h-32 object-cover rounded-lg mb-4 md:mb-0"
              />

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {restaurant.name}
                </h1>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span>{restaurant.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Truck className="h-4 w-4" />
                    <span>${restaurant.deliveryFee} delivery</span>
                  </div>
                  <span>Min. order: ${restaurant.minimumOrder}</span>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {restaurant.cuisine.map((type) => (
                    <span
                      key={type}
                      className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Ingredient Section */}
            <div className="flex-1 mt-10 space-y-8">
              <section className="bg-white rounded-xl shadow p-6 border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Ingredient Preferences
                </h2>
                <div className="flex flex-wrap gap-3 mb-4">
                  {[
                    "Extra Cheese",
                    "Spicy",
                    "No Onions",
                    "Gluten Free",
                    "Vegan",
                  ].map((ingredient) => (
                    <label
                      key={ingredient}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-50 border rounded-full shadow-sm cursor-pointer 
                      hover:shadow-md hover:border-orange-500 transition-all"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                        value={ingredient}
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {ingredient}
                      </span>
                    </label>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setShowCheckout(true);
                    setCheckoutStep("checkout");
                  }}
                  className="mt-4 px-6 py-3 rounded-lg bg-orange-600 text-white font-semibold shadow 
                  hover:bg-orange-700 hover:shadow-lg focus:outline-none focus:ring-2 
                  focus:ring-orange-300 transition-all"
                >
                  Order Now
                </button>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-0">
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-orange-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category === "all" ? "All Items" : category}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No items found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} menuItem={item} />
            ))}
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6 animate-slideUp">
            <div className="flex justify-end mb-4">
              <button onClick={() => setShowCheckout(false)}>
                <X className="h-6 w-6 text-gray-600 hover:text-gray-900" />
              </button>
            </div>

            {/* Step 1: Checkout */}
            {checkoutStep === "checkout" && (
              <>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Checkout
                </h2>
                <section className="mb-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Delivery Address
                  </h3>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your address"
                    className="w-full px-4 py-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-700"
                    rows={3}
                  />
                  <button
                    onClick={useCurrentLocation}
                    className="mt-2 text-sm text-orange-600 hover:underline"
                  >
                    Use Current Location
                  </button>
                </section>

                <section className="mb-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Payment Options
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:shadow-md hover:border-orange-500 transition-all">
                      <div className="flex items-center gap-2">
                        <input type="radio" name="payment" value="cod" className="text-orange-600" />
                        <span className="text-sm font-medium text-gray-700">Cash on Delivery</span>
                      </div>
                      <span className="text-xs text-gray-500">Pay at doorstep</span>
                    </label>
                    <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:shadow-md hover:border-orange-500 transition-all">
                      <div className="flex items-center gap-2">
                        <input type="radio" name="payment" value="online" className="text-orange-600" />
                        <span className="text-sm font-medium text-gray-700">Online Payment</span>
                      </div>
                      <span className="text-xs text-gray-500">UPI / Cards / Net Banking</span>
                    </label>
                  </div>
                </section>

                <button
                  onClick={() => setCheckoutStep("confirm")}
                  className="w-full px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-all"
                >
                  Confirm Order
                </button>
              </>
            )}

            {/* Step 2: Confirm */}
            {checkoutStep === "confirm" && (
              <div className="text-center space-y-4">
                <p className="text-gray-700 text-lg">
                  Are you sure you want to confirm this order?
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => setCheckoutStep("checkout")}
                    className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setCheckoutStep("success")}
                    className="px-6 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-all"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Success */}
            {checkoutStep === "success" && (
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold text-green-600">
                  ✅ Successfully Confirmed!
                </h3>
                <p className="text-gray-600">Your order has been placed successfully.</p>
                <button
                  onClick={() => {
                    setShowCheckout(false);
                    setCheckoutStep("checkout");
                  }}
                  className="px-6 py-3 rounded-lg bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all"
                >
                  Continue
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Internal CSS for animation */}
      <style>
        {`
          @keyframes slideUp {
            from {transform: translateY(50px); opacity: 0;}
            to {transform: translateY(0); opacity: 1;}
          }
          .animate-slideUp {
            animation: slideUp 0.3s ease-out;
          }
        `}
      </style>
    </div>
  );
};

export default RestaurantMenu;
