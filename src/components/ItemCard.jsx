import React from 'react';
import { Link } from 'react-router-dom';

function ItemCard({ item }) {
  return (
    <article className="item-card">
      <div className="food-icon" aria-hidden="true">{item.name.slice(0, 1)}</div>
      <div className="card-content">
        <p className="eyebrow">{item.category}</p>
        <h2>{item.name}</h2>
        <p className="card-description">{item.description}</p>
        <Link className="text-link" to={`/items/${item.id}`}>View details <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

export default ItemCard;