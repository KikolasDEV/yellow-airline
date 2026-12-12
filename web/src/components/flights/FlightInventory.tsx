'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { BookingDialog } from './BookingDialog';
import { Icon } from '@/components/ui/Icon';
import type { Flight } from '@/types/flight';

const subscribe = (notify: () => void) => {
  window.addEventListener('storage', notify);
  window.addEventListener('destination-changed', notify);
  return () => { window.removeEventListener('storage', notify); window.removeEventListener('destination-changed', notify); };
};
const readDestination = () => { try { return localStorage.getItem('yellow-airline-destination') ?? ''; } catch { return ''; } };

const destinationPhotos: Record<string, string> = {
  Roma: 'roma', Rome: 'roma', París: 'paris', Paris: 'paris', Barcelona: 'barcelona', Madrid: 'madrid',
};

export const FlightInventory = () => {
  const { t, i18n } = useTranslation();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [selected, setSelected] = useState<Flight | null>(null);
  const recommendation = useSyncExternalStore(subscribe, readDestination, () => '');
  const locale = i18n.language.startsWith('en') ? 'en-GB' : 'es-ES';

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/flights', { cache: 'no-store', signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error(); return response.json(); })
      .then((data) => setFlights(Array.isArray(data) ? data : []))
      .catch((failure) => { if (failure.name !== 'AbortError') setError(true); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const matches = flights.filter((flight) =>
    normalize(flight.origin).includes(normalize(origin)) && normalize(flight.destination).includes(normalize(destination))
    && (!date || flight.departureTime.slice(0, 10) === date));
  const destinations = useMemo(() => {
    const cities = [...new Set(flights.map((flight) => flight.destination))];
    return cities.sort((left, right) => Number(right === recommendation) - Number(left === recommendation)).slice(0, 4);
  }, [flights, recommendation]);
  const days = [...new Set(flights.filter((flight) =>
    normalize(flight.origin).includes(normalize(origin)) && normalize(flight.destination).includes(normalize(destination)))
    .map((flight) => flight.departureTime.slice(0, 10)))];

  const choose = (flight: Flight) => {
    setSelected(flight);
    try {
      localStorage.setItem('yellow-airline-destination', flight.destination);
      window.dispatchEvent(new Event('destination-changed'));
    } catch { /* Optional preference. */ }
  };

  return <div className="home-page">
    <section className="travel-hero" aria-labelledby="travel-heading">
      <div className="hero-inner content-width">
        <div className="search-panel">
          <div className="search-panel-heading"><span><Icon name="plane" />{t('nav_flights')}</span><span>{t('one_way_label')}</span></div>
          <div className="search-fields">
            <label className="search-field"><Icon name="plane" /><span><span className="search-label">{t('search_origin')}</span>
              <input list="origins" value={origin} onChange={(event) => setOrigin(event.target.value)} placeholder={t('origin_placeholder')} />
            </span></label>
            <label className="search-field"><Icon name="pin" /><span><span className="search-label">{t('search_destination')}</span>
              <input list="destinations" value={destination} onChange={(event) => setDestination(event.target.value)} placeholder={t('destination_placeholder')} />
            </span></label>
            <label className="search-field"><Icon name="calendar" /><span><span className="search-label">{t('search_date')}</span>
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </span></label>
            <button className="search-clear" onClick={() => { setOrigin(''); setDestination(''); setDate(''); }}><Icon name="close" />{t('clear_filters')}</button>
          </div>
          <datalist id="origins">{[...new Set(flights.map((flight) => flight.origin))].map((city) => <option key={city}>{city}</option>)}</datalist>
          <datalist id="destinations">{[...new Set(flights.map((flight) => flight.destination))].map((city) => <option key={city}>{city}</option>)}</datalist>
          <p className="search-help">{t('instant_filters')}</p>
        </div>
        <div className="hero-message">
          <p className="hero-eyebrow"><span />{t('hero_eyebrow')}</p>
          <h1 id="travel-heading">{t('travel_title')}<em>{t('travel_title_accent')}</em></h1>
          <p className="hero-copy">{t('travel_copy')}</p>
          <a className="cta-primary hero-cta" href="#offers-section">{t('explore_destinations')}<Icon name="arrow" /></a>
        </div>
        <div className="hero-bottom"><span>YELLOW AIRLINE — {t('hero_signoff')}</span><span className="hero-bottom-right"><Icon name="globe" />{t('hero_out_there')}</span></div>
      </div>
    </section>

    <div className="journey-benefits">
      <div className="content-width benefits-grid">
        <div><Icon name="plane" /><span>{t('benefit_routes')}</span></div>
        <div><Icon name="seat" /><span>{t('benefit_seats')}</span></div>
        <div><Icon name="ticket" /><span>{t('benefit_bookings')}</span></div>
      </div>
    </div>

    <section id="offers-section" className="destinations-section content-width" aria-labelledby="destinations-heading">
      <div className="section-heading">
        <div><p className="eyebrow">{t('discover')}</p><h2 id="destinations-heading" className="section-title">{t('discover_title')}</h2></div>
        <p className="section-heading-copy">{t('discover_copy')}</p>
      </div>
      {loading && <div className="destination-skeletons" role="status" aria-label={t('loading')}>{[0, 1, 2, 3].map((item) => <div key={item} />)}</div>}
      {!loading && error && <p className="empty-state" role="alert">{t('flights_error')}</p>}
      {!loading && !error && !destinations.length && <p className="empty-state">{t('no_flights')}</p>}
      <div className="destination-grid">
        {destinations.map((city, index) => <button key={city} className="destination-card" aria-pressed={destination === city} onClick={() => { setDestination(city); setDate(''); }}>
          <span className="destination-photo" style={{ backgroundImage: `url('/images/${destinationPhotos[city] ?? 'escape'}.webp')` }} aria-hidden="true"><span className="destination-index">0{index + 1}</span><span className="destination-arrow"><Icon name="arrow" /></span></span>
          <span className="destination-details"><span><span className="destination-kicker">{t('destination')}</span><span className="destination-name">{city}</span></span>
            <span className="destination-price"><span>{t('from_label')}</span><strong>{new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(Math.min(...flights.filter((flight) => flight.destination === city).map((flight) => flight.finalPrice)))}</strong><small>{t('per_person_short')}</small></span>
          </span>
        </button>)}
      </div>
    </section>

    <section id="inventory-section" className="inventory-section" aria-labelledby="flights-heading">
      <div className="content-width">
        <div className="section-heading"><div><p className="eyebrow">{t('flight_eyebrow')}</p><h2 id="flights-heading" className="section-title">{t('available_flights')}</h2></div><span className="results-count" aria-live="polite">{t('results_count', { count: matches.length })}</span></div>
        <p className="one-way-note">{t('one_way_note')}</p>
        <div className="date-strip" aria-label={t('available_dates')}>
          <Icon name="calendar" />
          {days.map((day) => <button key={day} className="booking-chip" aria-pressed={date === day} onClick={() => setDate(day)}>
            {new Date(`${day}T12:00:00Z`).toLocaleDateString(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' })}
          </button>)}
        </div>
        {loading && <p className="empty-state" role="status">{t('loading')}</p>}
        {error && <p className="empty-state" role="alert">{t('flights_error')}</p>}
        {!loading && !error && !matches.length && <div className="empty-state"><Icon name="plane" /><p>{t('no_flights')}</p></div>}
        <div className="flight-list">{matches.map((flight) => <article key={flight.id} className="flight-card">
          <div className="flight-airline"><span className="flight-brand-icon"><Icon name="plane" /></span><span>yellowairline<span>{t('one_way_label')}</span></span></div>
          <div className="flight-route"><div><span className="flight-city">{flight.origin}</span><span className="flight-time">{new Date(flight.departureTime).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} <small>UTC</small></span></div><span className="flight-path" aria-hidden="true"><span /><Icon name="plane" /><span /></span><div><h3 className="flight-city">{flight.destination}</h3><span className="flight-date">{new Date(flight.departureTime).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</span></div></div>
          <p className="flight-availability"><span />{t('seats_left', { count: flight.availableSeats })}</p>
          <div className="flight-price"><strong>{new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(flight.finalPrice)}</strong><span>{t('per_person')}</span></div>
          <button className="cta-primary flight-book" disabled={flight.availableSeats < 1} onClick={() => choose(flight)}>{t('book_flight')}<Icon name="arrow" /></button>
        </article>)}</div>
      </div>
    </section>

    <section className="gold-section content-width" aria-labelledby="gold-heading">
      <div className="gold-banner">
        <div className="gold-banner-copy"><p className="eyebrow">YELLOW GOLD</p><h2 id="gold-heading">{t('gold_title')}<br /><span>{t('gold_title_accent')}</span></h2><p>{t('gold_copy')}</p><Link className="cta-dark" href="/vip">{t('join_vip_cta')}<Icon name="arrow" /></Link></div>
        <div className="gold-art" aria-hidden="true"><span className="gold-orbit gold-orbit-one" /><span className="gold-orbit gold-orbit-two" /><span className="gold-art-word">let’s<br />go.</span><Icon name="plane" className="gold-art-plane" /><span className="gold-art-caption">YELLOW GOLD / YOUR NEXT CHAPTER</span></div>
      </div>
    </section>
    {selected && <BookingDialog flight={selected} onClose={() => setSelected(null)} />}
  </div>;
};
