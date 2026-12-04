import { useState } from 'react';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    console.log('Booking details:', formData);

    setMessage('Booking form submitted successfully!');
  };

  return (
    <main className="container">
      <h1>Book a Study Space</h1>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="spaceId">Select Space</label>

          <select
            id="spaceId"
            name="spaceId"
            value={formData.spaceId}
            onChange={handleChange}
            required
          >
            <option value="">Choose a space</option>
            <option value="1">Study Room A</option>
            <option value="2">Study Room B</option>
            <option value="3">Computer Lab</option>
          </select>
        </div>

        <div>
          <label htmlFor="date">Booking Date</label>

          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div>
          <label htmlFor="startTime">Start Time</label>

          <input
            type="time"
            id="startTime"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="endTime">End Time</label>

          <input
            type="time"
            id="endTime"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Submit Booking</button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;
