import { Partner } from '@/lib/types';

interface PartnerCardProps {
  partner: Partner;
  compact?: boolean;
}

export function PartnerCard({ partner, compact = false }: PartnerCardProps) {
  const content = (
    <div className="flex items-center gap-3 p-3 bg-white rounded-xl active:bg-[rgba(60,60,67,0.08)] transition-colors">
      <div className="w-12 h-12 bg-[rgba(0,77,60,0.12)] rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-[#004D3C] font-bold text-lg">
          {partner.name.charAt(0)}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-[15px] font-semibold text-black truncate">
          {partner.name}
        </h3>
        <p className="text-[13px] text-[#004D3C]">{partner.role}</p>
        {!compact && (
          <p className="text-[13px] text-[rgba(60,60,67,0.6)] mt-0.5 line-clamp-1">
            {partner.description}
          </p>
        )}
      </div>
      <svg className="w-5 h-5 text-[rgba(60,60,67,0.3)] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  );

  if (partner.link) {
    return (
      <a href={partner.link} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return content;
}
