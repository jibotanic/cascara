import { TimeSlot } from '../types';

export function generateTimeSlots(date: Date = new Date()): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const currentHour = date.getHours();
  const currentMinute = date.getMinutes();

  // Opening hours: 9h - 17h30 (last slot)
  for (let hour = 9; hour < 18; hour++) {
    for (const minute of [0, 30]) {
      // Skip past time slots
      if (hour < currentHour || (hour === currentHour && minute <= currentMinute)) {
        continue;
      }

      // Simulate availability (in real app, this would come from backend)
      const available = Math.random() > 0.15;
      const remainingSlots = available ? Math.floor(Math.random() * 4) + 1 : 0;

      slots.push({
        id: `slot-${hour}-${minute}`,
        time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
        available,
        remainingSlots,
      });
    }
  }

  return slots;
}

export function formatTimeSlot(slot: TimeSlot): string {
  return `${slot.time} - ${parseInt(slot.time.split(':')[0]) + (parseInt(slot.time.split(':')[1]) >= 30 ? 1 : 0)}:${(parseInt(slot.time.split(':')[1]) + 30) % 60 === 0 ? '00' : '30'}`;
}
