import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ProgramCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
}

export function ProgramCard({ title, description, image, href }: ProgramCardProps) {
  const { t } = useLanguage();

  return (
    <article className="program-card group h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          width="400"
          height="300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <span className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive-600">
          {t('programs.eyebrow') as string}
        </span>
        <h3 className="mb-3 text-xl font-semibold text-forest-950 text-balance">
          {title}
        </h3>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground text-balance">
          {description}
        </p>
        <Link to={href} className="card-link mt-auto">
          {t('programs.cta') as string}
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
