import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';

interface VolunteerCardProps {
  number: string;
  title: string;
  description: string;
  href: string;
}

export function VolunteerCard({ number, title, description, href }: VolunteerCardProps) {
  const { t } = useLanguage();

  return (
    <article className="volunteer-card group flex h-full flex-col">
      <div className="mb-5 flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-100 font-serif text-base font-semibold text-forest-800 ring-8 ring-forest-50/60">
          {number}
        </span>
        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-olive-600">
            {t('volunteer.eyebrow') as string}
          </span>
          <h3 className="text-xl font-semibold text-forest-950 text-balance">
            {title}
          </h3>
        </div>
      </div>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground text-balance">
        {description}
      </p>
      <Link to={href} className="card-link mt-auto">
        {t('volunteer.cta') as string}
        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
