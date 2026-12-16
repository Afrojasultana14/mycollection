import React from 'react';
import { Link } from 'react-router-dom';
import { items } from '../data/items.js';

function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">A LITTLE COLLECTION OF GOOD FOOD</p>
      <h1>Food brings people <span>together.</span></h1>
      <p className="hero-text">
        Welcome to my favourite foods collection. Explore dishes, search for something
        delicious, and learn a little about each one.
      </p>
      <div className="hero-actions">
        <Link className="primary-button" to="/items">Explore collection</Link>
        <Link className="secondary-link" to="/about">About this project</Link>
      </div>
      <div className="count-panel">
        <strong>{items.length}</strong>
        <span>foods in my collection</span>
      </div>
    </section>
  );
}

export default Home;