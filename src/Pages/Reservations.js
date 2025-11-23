// pages/Reservations.js
import { useState } from 'react';

const Reservations = () => {
  const [reservationData, setReservationData] = useState({
    date: '',
    time: '',
    guests: 2,
    name: '',
    email: '',
    phone: ''
  });

  return (
    <div className="reservations-page">
      <div className="reservation-hero">
        <h1>Make a Reservation</h1>
      </div>

      <div className="reservation-form-container">
        <form className="reservation-form">
          <div className="form-group">
            <label>Date</label>
            <input 
              type="date" 
              value={reservationData.date}
              onChange={(e) => setReservationData({...reservationData, date: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Time</label>
            <select 
              value={reservationData.time}
              onChange={(e) => setReservationData({...reservationData, time: e.target.value})}
            >
              <option value="">Select Time</option>
              <option value="17:00">5:00 PM</option>
              <option value="17:30">5:30 PM</option>
              {/* Add more time slots */}
            </select>
          </div>

          <div className="form-group">
            <label>Number of Guests</label>
            <select 
              value={reservationData.guests}
              onChange={(e) => setReservationData({...reservationData, guests: parseInt(e.target.value)})}
            >
              {[1,2,3,4,5,6,7,8].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              value={reservationData.name}
              onChange={(e) => setReservationData({...reservationData, name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={reservationData.email}
              onChange={(e) => setReservationData({...reservationData, email: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input 
              type="tel" 
              value={reservationData.phone}
              onChange={(e) => setReservationData({...reservationData, phone: e.target.value})}
            />
          </div>

          <button type="submit" className="submit-reservation">
            Book Table
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservations;