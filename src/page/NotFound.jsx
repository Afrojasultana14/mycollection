import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="empty-state not-found">
      <p className="eyebrow">404 ERROR</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="primary-button" to="/">Go home</Link>
    </section>
  );
}

export default NotFound;