import { useState } from 'react';

interface BookingFormProps {
  eventPrice: number;
}

export function BookingForm({ eventPrice }: BookingFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [seats, setSeats] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);

  const total = eventPrice * seats;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.includes('@')) newErrors.email = 'Valid email is required';
    if (!phone.trim()) newErrors.phone = 'Phone is required';
    if (seats < 1 || seats > 4) newErrors.seats = 'Max 4 seats';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate sending (later connect to API)
    setErrors({});
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      alert(`Booked ${seats} seat(s) for ${name}! Total: LKR ${total.toLocaleString()}`);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
      <h3>Book your seats</h3>
      
      <div style={{ marginBottom: '12px' }}>
        <label>Full Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        {errors.name && <p style={{ color: 'red', fontSize: '12px' }}>{errors.name}</p>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        {errors.email && <p style={{ color: 'red', fontSize: '12px' }}>{errors.email}</p>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label>Phone</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        {errors.phone && <p style={{ color: 'red', fontSize: '12px' }}>{errors.phone}</p>}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label>Seats (Max 4)</label>
        <input type="number" min="1" max="4" value={seats} onChange={(e) => setSeats(Number(e.target.value))} style={{ width: '100%', padding: '8px' }} />
        {errors.seats && <p style={{ color: 'red', fontSize: '12px' }}>{errors.seats}</p>}
      </div>

      <div style={{ fontWeight: 'bold', marginBottom: '12px' }}>
        Total: LKR {total.toLocaleString()}
     </div>

      <button type="submit" disabled={isSending} style={{ width: '100%', padding: '12px', backgroundColor: '#0F766E', color: 'white', border: 'none', borderRadius: '8px', cursor: isSending ? 'not-allowed' : 'pointer' }}>
        {isSending ? 'Sending...' : 'Book seat'}
      </button>
    </form>
  );
}