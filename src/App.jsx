import React from "react";
import Saitbar from "./components/saitbar/Saitbar";
import Header from "./components/header/Header";
import Food from "./components/food/Food";
import Banner from "./components/banner/Banner";
import Order from "./components/order/Order";
import "./App.css";

const App = () => {
  const orderPanelData = {
    header: {
      title: "Current Order",
      clearText: "Clear"
    },

    items: [
      { id: 1, name: "Soba - Buckwheat Noodles", price: 22 },
      { id: 2, name: "Unagi - Grilled Eel", price: 22 },
      { id: 3, name: "Yakitori - Grilled Chicken", price: 22 }
    ],

    promo: {
      label: "Select available promo to apply",
      buttonText: "20% Off Entire Order"
    },

    summary: {
      taxRate: 0.1,
      labels: {
        subTotal: "Sub Total",
        tax: "Tax",
        discount: "Discount",
        total: "Total"
      }
    },

    payment: {
      title: "Payment Mode",
      methods: ["Cash", "Card", "E-Wallet"],
      buttonText: "Pay Now"
    }
  };

  return (
    <div className="app-wrapper">
      <Saitbar />

      <div className="main-wrapper">
        <Header />

        <div className="layout">
          <main className="content-area">
            <Food />
          </main>

         
        </div>

        <Banner />
      </div>
      <div className="order-js">
         <Order data={orderPanelData} />
      </div>
    </div>
  );
};

export default App;
