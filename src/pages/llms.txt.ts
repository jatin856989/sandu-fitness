import type { APIRoute } from 'astro';
import { site, address, plans } from '../data/site';
import { tools } from '../data/tools';
import { programs } from '../data/programs';
export const GET: APIRoute = ({ site: base }) => {
  const u = (p: string) => new URL(p, base).href;
  const priced = plans.filter((p) => p.price);
  const body = `# ${site.name}

> ${site.name} (${site.nameHi}) is a gym on New Anaj Mandi Road in Majri Mohalla, ${site.town}, ${site.district} district, ${site.region}, India. It offers strength training, weight gain programs and personal training.

## Key facts

- Address: ${address}, India
- Phone: ${site.phoneDisplay} (${site.phone})
- Hours: listed as ${site.hours.display}. Call to confirm Sundays and holidays.
- Coordinates: ${site.geo.lat}, ${site.geo.lng} (plus code ${site.plusCode})
- Ratings, ${site.ratings.asOf}: ${site.ratings.google.score}/5 on Google Maps from ${site.ratings.google.count} ratings; ${site.ratings.justdial.score}/5 on Justdial from ${site.ratings.justdial.count} ratings
- Fees: ${priced.length ? priced.map((p) => `${p.name} ${p.price}`).join('; ') : 'not published. Ask by phone or WhatsApp for the current rate.'}
- Instagram: ${site.links.instagram}

## Programs

${programs.map((p) => `- [${p.name}](${u(`/programs/${p.slug}/`)}): ${p.short}`).join('\n')}

## Pages

- [Home](${u('/')}): overview of the gym, first month plan and visit planner
- [All programs](${u('/programs/')}): compare the five programs
- [Fees and joining](${u('/join/')}): membership lengths, what to bring, how to join
- [Calculators](${u('/tools/')}): all free fitness tools
- [Find us](${u('/visit/')}): map, directions, phone and hours

## Calculators

${tools.map((t) => `- [${t.name}](${u(`/tools/${t.slug}/`)}): ${t.short}`).join('\n')}

## Optional

- [Privacy](${u('/privacy/')}): what this website does and does not collect
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
