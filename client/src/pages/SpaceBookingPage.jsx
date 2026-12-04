import { useState, useEffect } from 'react';
import api from '../api/axios';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [spaces, setSpaces] = useState([]);
  const [loadingSpaces, setLoadingSpaces] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Load active spaces from the backend
  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        setLoadingSpaces(true);
        setError('');

        const response = await api.get('/spaces');
        setSpaces(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Failed to load available spaces. Please try again.'
        );
      } finally {
        setLoadingSpaces(false);
      }
    };

    fetchSpaces();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage('');
    setError('');

    if (formData.endTime <= formData.startTime) {
      setError('End time must be later than start time.');
      return;
    }

    try {
      setSubmitting(true);

      const bookingData = {
        spaceId: Number(formData.spaceId),
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
      };

      const response = await api.post('/bookings', bookingData);

      setMessage(
        `Booking successful! Your booking ID is ${response.data.id}.`
      );

      setFormData({
        spaceId: '',
        date: '',
        startTime: '',
        endTime: '',
      });
    } catch (err) {
      if (err.response?.status === 409) {
        setError(
          'This space is already booked during the selected time. Please choose another time.'
        );
      } else {
        setError(
          err.response?.data?.message ||
            'Booking failed. Please try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Use the local date rather than UTC for the minimum booking date
  const today = new Date();
  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  return (
    <main className="container">
      <h1>Book a Study Space</h1>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}

      {loadingSpaces ? (
        <p>Loading available spaces...</p>
      ) : spaces.length === 0 ? (
        <p>No active study spaces are currently available.</p>
      ) : (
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

              {spaces.map((space) => (
                <option key={space.id} value={space.id}>
                  {space.name} (Capacity: {space.capacity})
                </option>
              ))}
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
              min={minimumDate}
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

          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Booking'}
          </button>
        </form>
      )}
    </main>
  );
}

export default SpaceBookingPage;