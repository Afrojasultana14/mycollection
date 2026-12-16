import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { items } from '../data/items.js';

function ItemDetail() {
  const { id } = useParams();
  const item = items.find((food) => food.id === Number(id));

  if (!item) {
    return (
      <section className="empty-state detail-empty">
        <p className="eyebrow">ITEM NOT FOUND</p>
        <h1>Sorry, this food does not exist.</h1>
        <p>Please choose an item from the collection.</p>
        <Link className="primary-button" to="/items">Back to collection</Link>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <p className="eyebrow">FOOD DETAILS</p>
      <div className="detail-icon" aria-hidden="true">{item.name.slice(0, 1)}</div>
      <h1>{item.name}</h1>
      <dl className="details-list">
        <div><dt>ID</dt><dd>{item.id}</dd></div>
        <div><dt>Category</dt><dd>{item.category}</dd></div>
        <div><dt>Origin</dt><dd>{item.origin}</dd></div>
        <div><dt>Description</dt><dd>{item.description}</dd></div>
      </dl>
      <Link className="primary-button" to="/items">← Back to list</Link>
    </section>
  );
}

export default ItemDetail;