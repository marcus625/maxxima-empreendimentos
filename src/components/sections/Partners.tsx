import { partnersLogos } from '@/lib/data'

export function Partners() {
  return (
    <section className="py-12 bg-white border-y border-border overflow-hidden flex flex-col items-center justify-center">
      <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">
        Parceiros Estratégicos & Instituições Financeiras
      </p>

      <div className="w-full flex overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-16 px-8 items-center">
          {/* Double array for infinite scroll effect */}
          {[...partnersLogos, ...partnersLogos, ...partnersLogos].map((partner, idx) => (
            <img
              key={idx}
              src={partner.url}
              alt={partner.name}
              className="h-8 md:h-10 w-auto object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
