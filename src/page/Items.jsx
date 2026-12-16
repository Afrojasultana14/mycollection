import React from 'react';
import { useState } from 'react';
import ItemCard from '../components/ItemCard.jsx';
import { items } from '../data/items.js';

function Items() {
  const [searchText, setSearchText] = useState('');

  const filteredItems = items.filter((item) => {
    const search = searchText.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.origin.toLowerCase().includes(search)
    );
  });

  return (
    <section>
      <div className="section-heading">
        <p className="eyebrow">BROWSE THE COLLECTION</p>
        <h1>My favourite foods</h1>
        <p>Search by food name, category or origin.</p>
      </div>

      <label className="search-label" htmlFor="food-search">Search foods</label>
      <input
        id="food-search"
        className="search-input"
        type="search"
        placeholder="Try biryani, dessert, Bangladesh..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <p className="result-count">
        Showing <strong>{filteredItems.length}</strong> of <strong>{items.length}</strong>
        {filteredItems.length === 1 ? ' item' : ' items'}
      </p>

      {filteredItems.length > 0 ? (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Nothing found</h2>
          <p>Try another food name or category.</p>
        </div>
      )}
    </section>
  );
}

export default Items;