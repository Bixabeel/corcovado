import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface CauseCardProps {
  title: string;
  image: string;
  href: string;
}

export function CauseCard({ title, image, href }: CauseCardProps) {
  const { t } = useLanguage();

  return (
    <article className="cause-card group h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          width="400"
          height="300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/25 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-4 line-clamp-2 text-lg font-semibold text-forest-950 text-balance">
          {title}
        </h3>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="card-link mt-auto"
        >
          {t('causes.cta') as string}
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
