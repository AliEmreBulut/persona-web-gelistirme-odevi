import { useState } from 'react';
import type { IEvent } from '../Interfaces/event.interface';

interface Props {
  events: IEvent[];
  onDelete: (id: string) => void;
  onUpdate: (updatedEvent: IEvent) => void;
}

export default function EventList({ events, onDelete, onUpdate }: Props) {
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editLocation, setEditLocation] = useState('');

  const startEdit = (event: IEvent) => {
    setEditId(event.id);
    setEditTitle(event.title);
    setEditDate(event.date);
    setEditLocation(event.location);
  };

  const handleSave = (id: string) => {
    onUpdate({
      id,
      title: editTitle,
      date: editDate,
      location: editLocation,
      description: '' 
    });
    setEditId(null);
  };

  if (events.length === 0) {
    return <p className="text-gray-500">Henüz etkinlik eklenmemiş.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {events.map((event) => (
        <div key={event.id} className="border border-gray-200 p-4 rounded bg-gray-50">
          
          {editId === event.id ? (
            <div className="flex flex-col gap-2">
              <input 
                className="border p-2 rounded" 
                value={editTitle} 
                onChange={(e) => setEditTitle(e.target.value)} 
              />
              <input 
                type="date" 
                className="border p-2 rounded" 
                value={editDate} 
                onChange={(e) => setEditDate(e.target.value)} 
              />
              <input 
                className="border p-2 rounded" 
                value={editLocation} 
                onChange={(e) => setEditLocation(e.target.value)} 
              />
              <div className="flex gap-2 mt-2">
                <button 
                  onClick={() => handleSave(event.id)} 
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Kaydet
                </button>
                <button 
                  onClick={() => setEditId(null)} 
                  className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                >
                  İptal
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{event.title}</h3>
                <p className="text-sm text-gray-600">
                 {event.date} | {event.location}
                </p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => startEdit(event)}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Düzenle
                </button>
                <button 
                  onClick={() => onDelete(event.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Sil
                </button>
              </div>
            </div>
          )}

        </div>
      ))}
    </div>
  );
}