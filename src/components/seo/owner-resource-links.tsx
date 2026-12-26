import Link from 'next/link';
import { COVERED_TOWN_HUBS, OWNER_RESOURCE_LINKS } from '@/data/owner-resources';

interface OwnerResourceLinksProps {
  currentPath?: string;
  title?: string;
}

export function OwnerResourceLinks({
  currentPath,
  title = 'Related owner resources',
}: OwnerResourceLinksProps) {
  const links = [
    ...COVERED_TOWN_HUBS.map((town) => ({
      label: `${town.name} owner hub`,
      href: town.href,
    })),
    ...OWNER_RESOURCE_LINKS,
  ].filter((link) => link.href !== currentPath);

  return (
    <section className="py-20 bg-white border-t border-black/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">{title}</h2>
        <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center">
          Open a town hub, verified owner case studies, the ordinance guide, or the local-versus-national management comparison.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <div className="p-5 rounded-2xl bg-gray-50 border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
                <span className="font-bold text-black/80">{link.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
