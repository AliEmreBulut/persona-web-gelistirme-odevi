import { useState } from 'react';
import type { IEvent } from '../Interfaces/event.interface';

interface Props {
  onAdd: (event: IEvent) => void;
}

export default function EventForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) {
      alert("Lütfen bütün bilgileri doldurunuz.");
        return;
    }

    const newEvent: IEvent = {
      id: Date.now().toString(),
      title,
      date,
      location,
      description: '' 
    };

    onAdd(newEvent);
    
    setTitle('');
    setDate('');
    setLocation('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium mb-1">Etkinlik Adı</label>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded p-2"
          placeholder="Örn: JavaScript Eğitimi"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Tarih</label>
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-300 rounded p-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Konum</label>
        <input 
          type="text" 
          value={location} 
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border border-gray-300 rounded p-2"
          placeholder="Örn: İzmir"
          required
        />
      </div>

      <button 
        type="submit" 
        className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded hover:bg-blue-700"
      >
        Etkinlik Oluştur
      </button>
    </form>
  );
}