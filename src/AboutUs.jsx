import React from 'react';
import './AboutUs.css';

function AboutUs({ onHomeClick, onPlantsClick, onCartClick }) {
  return (
    <div className="about-page">
      <nav className="navbar">
        <div className="nav-brand" onClick={onHomeClick}>Paradise Nursery</div>
        <div className="nav-links">
          <span onClick={onHomeClick}>Home</span>
          <span onClick={onPlantsClick}>Plants</span>
          <span onClick={onCartClick}>Cart</span>
        </div>
      </nav>

      <div className="about-content">
        <h1>About Paradise Nursery</h1>
        <p>
          Paradise Nursery was founded on a simple belief: a home feels more alive
          with something growing in it. What started as a single greenhouse has grown
          into a curated plant shop dedicated to helping people, whether first-time
          plant owners or seasoned collectors, bring healthy, thriving greenery into
          their spaces.
        </p>
        <p>
          Every plant we sell is hand-raised by our growers, checked for health and
          hardiness, and chosen for how well it will actually adapt to home
          conditions. We specialize in air-purifying varieties that quietly clean
          your indoor air, aromatic plants that fill a room with natural fragrance,
          and low-maintenance succulents perfect for beginners.
        </p>
        <p>
          Our mission is to make plant parenthood approachable. From detailed care
          guides to a support team that's always happy to answer questions, we're
          here to help your Paradise Nursery plants settle in and flourish, wherever
          you call home.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
