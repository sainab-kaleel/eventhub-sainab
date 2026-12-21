'use client';
import { useState } from 'react';
import { Button } from '@/components/Button';

interface BookingFormProps {
  eventPrice: number;
}

const inputClasses =
  'h-11 w-full rounded-sm border border-border bg-white px-3 text-sm text-ink-900 ' +
  'focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600';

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

    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.includes('@')) newErrors.email = 'Valid email is required';
    if (!phone.trim()) newErrors.phone = 'Phone is required';
    if (seats < 1 || seats > 4) newErrors.seats = 'Max 4 seats';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      alert(`Booked ${seats} seat(s) for ${name}! Total: LKR ${total.toLocaleString()}`);
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md rounded-md border border-border bg-surface p-4"
    >
      <h3 className="mb-4 font-heading text-lg font-semibold text-ink-900">
        Book your seats
      </h3>

      <div className="mb-3 flex flex-col gap-1">
        <label htmlFor="bf-name" className="text-sm font-semibold text-ink-900">
          Full Name
        </label>
        <input
          id="bf-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClasses}
        />
        {errors.name && (
          <p className="text-xs text-error-700">{errors.name}</p>
        )}
      </div>

      <div className="mb-3 flex flex-col gap-1">
        <label htmlFor="bf-email" className="text-sm font-semibold text-ink-900">
          Email
        </label>
        <input
          id="bf-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClasses}
        />
        {errors.email && (
          <p className="text-xs text-error-700">{errors.email}</p>
        )}
      </div>

      <div className="mb-3 flex flex-col gap-1">
        <label htmlFor="bf-phone" className="text-sm font-semibold text-ink-900">
          Phone
        </label>
        <input
          id="bf-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClasses}
        />
        {errors.phone && (
          <p className="text-xs text-error-700">{errors.phone}</p>
        )}
      </div>

      <div className="mb-3 flex flex-col gap-1">
        <label htmlFor="bf-seats" className="text-sm font-semibold text-ink-900">
          Seats (Max 4)
        </label>
        <input
          id="bf-seats"
          type="number"
          min="1"
          max="4"
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className={inputClasses}
        />
        {errors.seats && (
          <p className="text-xs text-error-700">{errors.seats}</p>
        )}
      </div>

      <div className="mb-3 font-bold text-ink-900">
        Total: LKR {total.toLocaleString()}
      </div>

      <Button type="submit" variant="primary" disabled={isSending} className="w-full">
        {isSending ? 'Sending...' : 'Book seat'}
      </Button>
    </form>
  );
}