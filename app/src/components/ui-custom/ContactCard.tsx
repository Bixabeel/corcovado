import { MapPin, Phone, Mail } from 'lucide-react';

interface ContactCardProps {
  title: string;
  address: string;
  phone: string;
  email: string;
}

export function ContactCard({ title, address, phone, email }: ContactCardProps) {
  return (
    <article className="contact-card h-full">
      <h3>{title}</h3>
      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
          <p className="text-sm leading-relaxed text-muted-foreground">{address}</p>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 shrink-0 text-olive-600" />
          <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-olive-600" />
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </article>
  );
}
