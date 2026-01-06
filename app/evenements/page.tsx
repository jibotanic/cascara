import { Metadata } from 'next';
import { EventCard } from '@/components/events';
import { events } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Événements | Cascara Coffee Shop',
  description: 'Ateliers, dégustations, pop-ups et moments de partage.',
};

export default function EvenementsPage() {
  // Group events by month
  const eventsByMonth = events.reduce((acc, event) => {
    const date = new Date(event.date);
    const monthKey = date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    if (!acc[monthKey]) acc[monthKey] = [];
    acc[monthKey].push(event);
    return acc;
  }, {} as Record<string, typeof events>);

  return (
    <div className="pb-4">
      {/* Header */}
      <section className="px-4 pt-4 pb-2">
        <h1 className="text-[34px] font-bold tracking-tight">Événements</h1>
        <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-1">
          Ateliers, dégustations et rencontres
        </p>
      </section>

      {/* Events by month */}
      <section className="px-4 mt-2">
        {Object.entries(eventsByMonth).map(([month, monthEvents]) => (
          <div key={month} className="mb-6">
            <h2 className="text-[13px] font-normal text-[rgba(60,60,67,0.6)] uppercase tracking-wide mb-2 px-1 capitalize">
              {month}
            </h2>
            <div className="space-y-2">
              {monthEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Newsletter CTA */}
      <section className="mx-4 mt-4">
        <div className="bg-[#004D3C] rounded-xl p-4 text-center text-white">
          <h3 className="text-[17px] font-semibold">Ne manquez rien</h3>
          <p className="text-[15px] text-white/80 mt-1">Inscrivez-vous à notre newsletter</p>
          <div className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 bg-white/20 rounded-xl text-white placeholder:text-white/50 text-[15px] focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="px-5 py-3 bg-white text-[#004D3C] rounded-xl font-semibold text-[15px] active:scale-95 transition-transform">
              OK
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
