import { Event } from '@/lib/types';
import { Badge } from '@/components/ui';
import { partners } from '@/lib/data/partners';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleDateString('fr-FR', { month: 'short' });
  const partner = event.partner ? partners.find(p => p.id === event.partner) : null;

  return (
    <div className="flex gap-3 p-3 bg-white rounded-xl active:bg-[rgba(60,60,67,0.08)] transition-colors">
      {/* Date */}
      <div className="w-14 h-14 bg-[#004D3C] rounded-xl flex flex-col items-center justify-center flex-shrink-0">
        <span className="text-white text-[20px] font-bold leading-none">{day}</span>
        <span className="text-white/80 text-[11px] uppercase mt-0.5">{month}</span>
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <h3 className="text-[15px] font-semibold text-black flex-1 line-clamp-1">
            {event.title}
          </h3>
          {partner && (
            <Badge variant="primary">
              {partner.name.split(' — ')[0]}
            </Badge>
          )}
        </div>
        <p className="text-[13px] text-[#004D3C] font-medium">{event.time}</p>
        <p className="text-[13px] text-[rgba(60,60,67,0.6)] mt-0.5 line-clamp-2">
          {event.description}
        </p>
      </div>
    </div>
  );
}
