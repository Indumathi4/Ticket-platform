import { useMemo, useState } from 'react';

const events = [
  { id: 'EVT-005', title: 'Jazz & Wine Evening', venue: 'Old Town Hall', date: '2026-12-18T17:57', category: 'Concert', price: 55, seats: 40 },
  { id: 'EVT-004', title: 'Hamlet - Open Air Theatre', venue: 'Botanical Gardens Stage', date: '2026-12-21T17:57', category: 'Theatre', price: 42, seats: 90 },
  { id: 'EVT-003', title: 'City Derby: United vs Rovers', venue: 'Grand Stadium', date: '2026-12-25T17:57', category: 'Sports', price: 65.5, seats: 480 },
  { id: 'EVT-001', title: 'Summer Nights Concert', venue: 'Riverside Amphitheater', date: '2027-01-01T17:57', category: 'Concert', price: 85, seats: 320 },
  { id: 'EVT-002', title: 'Tech Futures Conference 2026', venue: 'Metro Convention Center', date: '2027-01-15T17:57', category: 'Conference', price: 240, seats: 150 },
  { id: 'EVT-007', title: 'Champions League Semi-Final', venue: 'Grand Stadium', date: '2027-01-25T17:57', category: 'Sports', price: 120, seats: 0 },
  { id: 'EVT-006', title: 'Startup Founders Summit', venue: 'Harbor Point Hotel', date: '2027-02-09T17:57', category: 'Conference', price: 180, seats: 200 },
];

function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(date));
}

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(() => events.filter((event) => {
    const text = `${event.title} ${event.venue} ${event.id}`.toLowerCase();
    return (!search || text.includes(search.toLowerCase()))
      && (!category || event.category === category)
      && (!from || event.date >= from)
      && (!to || event.date.slice(0, 10) <= to)
      && (!minPrice || event.price >= Number(minPrice))
      && (!maxPrice || event.price <= Number(maxPrice));
  }), [search, category, from, to, minPrice, maxPrice]);

  return (
    <div className="app">
      <header>
        <a className="brand" href="/" aria-label="TicketHub home">
          <span className="brand-mark">T</span>
          <span>TicketHub</span>
        </a>
        <nav aria-label="Main navigation">
          <a className="active" href="/">Events</a>
        </nav>
        <button className="sign-in" type="button">Sign in</button>
      </header>

      <main>
        <section className="filters" aria-label="Search and filters">
          <label htmlFor="search">Search
            <input id="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, venue, or event code" />
          </label>
          <label htmlFor="category">Category
            <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All categories</option>
              <option value="Concert">Concert</option>
              <option value="Conference">Conference</option>
              <option value="Sports">Sports</option>
              <option value="Theatre">Theatre</option>
            </select>
          </label>
          <label htmlFor="from">From date
            <input id="from" type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
          </label>
          <label htmlFor="to">To date
            <input id="to" type="date" value={to} onChange={(event) => setTo(event.target.value)} />
          </label>
          <div className="price-filter">
            <label htmlFor="minPrice">Min price ($)
              <input id="minPrice" type="number" min="0" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} />
            </label>
            <label htmlFor="maxPrice">Max price ($)
              <input id="maxPrice" type="number" min="0" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} />
            </label>
          </div>
        </section>

        <section className="events" aria-live="polite">
          {filteredEvents.map((event) => (
            <article className="event-card" key={event.id}>
              <div className="card-meta">
                <span className={`badge ${event.category.toLowerCase()}`}>{event.category}</span>
                <span className="event-id">{event.id}</span>
              </div>
              <div className="card-body">
                <h2>{event.title}</h2>
                <p>{event.venue}</p>
                <p>{formatDate(event.date)}</p>
                <div className="card-stats">
                  <div><span>From</span><strong>${event.price.toFixed(2)}</strong></div>
                  <div><span>Seats</span><strong className={event.seats === 0 ? 'sold-out' : 'available'}>{event.seats === 0 ? 'Sold out' : `${event.seats} left`}</strong></div>
                </div>
              </div>
              <button type="button" disabled={event.seats === 0} onClick={() => setSelectedEvent(event)}>
                {event.seats === 0 ? 'Sold out' : 'Book tickets'}
              </button>
            </article>
          ))}
          {filteredEvents.length === 0 && <p className="empty">No events match your filters.</p>}
        </section>
      </main>

      <footer>TicketHub - book great nights out.</footer>

      {selectedEvent && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedEvent(null)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="close" type="button" aria-label="Close booking" onClick={() => setSelectedEvent(null)}>×</button>
            <h2 id="booking-title">Book {selectedEvent.title}</h2>
            <p>{selectedEvent.venue} · {formatDate(selectedEvent.date)}</p>
            <strong>${selectedEvent.price.toFixed(2)} per ticket</strong>
          </section>
        </div>
      )}
    </div>
  );
}
