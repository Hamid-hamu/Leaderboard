import React from 'react';

function Home() {
  const cards = Array.from({ length: 20 }, (_, i) => (
    <div className="col-6 col-md-4 col-lg-3" key={i}>
      <div className="card card-home p-3">
        <h5>Card #{i + 1}</h5>
        <p className="text-muted">This is an example card.</p>
        <button className="btn btn-sm btn-info">Action</button>
      </div>
    </div>
  ));

  return (
    <section>
      <h2 className="mb-4">Welcome to my world</h2>
      <div className="row g-3">{cards}</div>
    </section>
  );
}

export default Home;
