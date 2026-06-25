import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { socialIconMap } from "@/lib/social-icons";
import type { FooterData, ContactInfo, SocialLink } from "@/types";

interface FooterProps {
  footer: FooterData;
  contact: ContactInfo;
}

export function Footer({ footer, contact }: FooterProps) {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-sm">RJ</div>
              <span className="font-bold text-lg">Smt. Rakhee Jadhav</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">{footer.description}</p>
            <div className="flex gap-3">
              {contact.socialLinks.map((link: SocialLink) => {
                const Icon = socialIconMap[link.icon] || Mail;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
                    aria-label={link.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-lg mb-4 text-primary">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-white/70 hover:text-white text-sm transition-colors duration-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-semibold text-lg mb-4 text-primary">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>{contact.address}</span>
              </li>
              {contact.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <a href={`tel:${phone}`} className="hover:text-white transition-colors">{phone}</a>
                </li>
              ))}
              {contact.emails.map((email) => (
                <li key={email} className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/50">
          <p>{footer.copyright}</p>
          <div className="flex gap-4">
            {footer.bottomLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
