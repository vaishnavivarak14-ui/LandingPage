import React from "react";
import "./Home.css";

function Home() {
  return (
    <main className="hero-content">
      <div className="content-left">
        <h1>Start Your Day With A Fresh Coffee</h1>

        <p>
          Coffee is one of the most loved beverages in the world. Enjoy a
          delicious cup made from premium beans and experience freshness in
          every sip.
        </p>

        <button className="btn-order">Order Now</button>
      </div>

      <div className="content-right">
        <img
          src="/download.jpeg"
          alt="Coffee Cup"
          className="coffee-image"
        />
      </div>
    </main>
  );
}

export default Home;