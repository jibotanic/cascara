import { Metadata } from 'next';
import { Button, Input } from '@/components/ui';
import { siteInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contact | Cascara Coffee Shop',
  description: 'Nous trouver, nous contacter. Horaires, adresse et formulaire de contact.',
};

export default function ContactPage() {
  const days = [
    { key: 'monday', label: 'Lundi' },
    { key: 'tuesday', label: 'Mardi' },
    { key: 'wednesday', label: 'Mercredi' },
    { key: 'thursday', label: 'Jeudi' },
    { key: 'friday', label: 'Vendredi' },
    { key: 'saturday', label: 'Samedi' },
    { key: 'sunday', label: 'Dimanche' },
  ];

  const getHoursDisplay = (dayKey: string) => {
    const hours = siteInfo.hours.structured[dayKey as keyof typeof siteInfo.hours.structured];
    if (!hours.open) return { open: false, text: 'Fermé' };
    if ('start' in hours && 'end' in hours) {
      return { open: true, text: `${hours.start} – ${hours.end}` };
    }
    return { open: false, text: 'Fermé' };
  };

  return (
    <div className="pb-4">
      {/* Header */}
      <section className="px-4 pt-4 pb-2">
        <h1 className="text-[34px] font-bold tracking-tight">Contact</h1>
        <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-1">
          Venez nous voir
        </p>
      </section>

      {/* Map placeholder */}
      <section className="px-4 mt-2">
        <div className="aspect-[16/9] bg-white rounded-xl flex items-center justify-center">
          <div className="text-center">
            <span className="text-5xl">📍</span>
            <p className="text-[13px] text-[rgba(60,60,67,0.6)] mt-2">{siteInfo.location.street}</p>
          </div>
        </div>
      </section>

      {/* Address & Quick Actions */}
      <section className="px-4 mt-4">
        <div className="bg-white rounded-xl overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(60,60,67,0.12)] active:bg-[rgba(60,60,67,0.08)]">
            <span className="text-2xl">📍</span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-[rgba(60,60,67,0.6)]">Adresse</p>
              <p className="text-[15px] text-black">{siteInfo.location.full}</p>
            </div>
            <span className="text-[15px] text-[#007AFF] font-medium">Itinéraire</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(60,60,67,0.12)]">
            <span className="text-2xl">🕐</span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-[rgba(60,60,67,0.6)]">Horaires</p>
              <p className="text-[15px] text-black">{siteInfo.hours.display}</p>
            </div>
          </div>
          <a href={siteInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 active:bg-[rgba(60,60,67,0.08)]">
            <span className="text-2xl">📸</span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-[rgba(60,60,67,0.6)]">Instagram</p>
              <p className="text-[15px] text-black">{siteInfo.handle}</p>
            </div>
            <span className="text-[15px] text-[#007AFF] font-medium">Suivre</span>
          </a>
        </div>
      </section>

      {/* Horaires détaillés */}
      <section className="px-4 mt-4">
        <h2 className="text-[13px] font-normal text-[rgba(60,60,67,0.6)] uppercase tracking-wide mb-2 px-1">
          Horaires détaillés
        </h2>
        <div className="bg-white rounded-xl overflow-hidden">
          {days.map((day, i, arr) => {
            const hours = getHoursDisplay(day.key);
            return (
              <div key={day.key} className={`flex items-center justify-between px-4 py-3 ${i < arr.length - 1 ? 'border-b border-[rgba(60,60,67,0.12)]' : ''}`}>
                <span className="text-[15px]">{day.label}</span>
                <span className={`text-[15px] ${hours.open ? '' : 'text-[rgba(60,60,67,0.6)]'}`}>
                  {hours.text}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-4 mt-6">
        <h2 className="text-[22px] font-bold mb-3">Écrivez-nous</h2>
        <div className="bg-white rounded-xl p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="Prénom" />
            <Input placeholder="Nom" />
          </div>
          <Input type="email" placeholder="Email" />
          <textarea
            rows={4}
            className="w-full px-4 py-3 bg-[#F2F2F7] rounded-xl text-[17px] text-black placeholder:text-[rgba(60,60,67,0.3)] focus:outline-none focus:ring-2 focus:ring-[#007AFF] resize-none"
            placeholder="Votre message..."
          ></textarea>
          <Button fullWidth>Envoyer</Button>
        </div>
      </section>

      {/* Social */}
      <section className="px-4 mt-6 text-center">
        <p className="text-[13px] text-[rgba(60,60,67,0.6)] mb-3">Retrouvez-nous</p>
        <div className="flex justify-center gap-3">
          <a href={siteInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#004D3C] active:scale-95 transition-transform">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63z"/>
            </svg>
          </a>
          <a href={siteInfo.social.tiktok} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#004D3C] active:scale-95 transition-transform">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
