import { Globe, Plane, ShieldCheck, Ship, Zap } from 'lucide-react';

export const SERVICES = [
  {
    id: 'international-shipping',
    title: 'International Shipping',
    body: 'Door-to-door delivery and warehouse pickup options for parcels and packages from Nigeria to destinations worldwide.',
    icon: Globe,
    detailHref: '/services/international-shipping',
  },
  {
    id: 'express-shipping',
    title: 'Express Shipping / Courier Services',
    body: 'Priority international courier delivery from Nigeria, with tracking and a choice of established delivery partners.',
    icon: Zap,
    detailHref: '/services/express-shipping',
    highlights: [
      {
        label: 'Courier delivery estimates',
        items: [
          'DHL Express — 2–5 business days',
          'UPS — 5–8 business days',
          'Aramex — 5–8 business days',
          'FedEx — 7–10 business days',
        ],
      },
      {
        label: 'Worldwide delivery',
        value: 'Over 220 countries — Express Shipping only.',
      },
    ],
    quoteService: 'Express Shipping',
  },
  {
    id: 'air-freight',
    title: 'Air Freight / Air Cargo',
    body: 'International air cargo solutions for individuals and businesses shipping goods from Nigeria to selected international destinations.',
    icon: Plane,
    detailHref: '/services/air-sea-cargo',
    highlights: [
      { label: 'Delivery time', value: '10–15 business days.' },
      {
        label: 'Tracking',
        value: 'Every Air Cargo shipment comes with a tracking ID, allowing customers to track their shipments.',
      },
      {
        label: 'Available destinations',
        value: 'United Kingdom, USA, Canada, Europe, Libya, Kenya, Tanzania, Uganda and South Africa.',
      },
    ],
    quoteService: 'Air Cargo',
  },
  {
    id: 'ocean-freight',
    title: 'Ocean Freight / Sea Cargo',
    body: 'Reliable sea freight solutions for customers shipping larger cargo from Nigeria to the United Kingdom.',
    icon: Ship,
    detailHref: '/services/air-sea-cargo',
    highlights: [
      { label: 'Delivery time', value: '6–8 weeks after departure.' },
      { label: 'Available destination', value: 'United Kingdom (UK) only.' },
    ],
    quoteService: 'Sea Cargo',
  },
  {
    id: 'secure-handling',
    title: 'Secure Package Handling',
    body: 'Careful, professional handling with proper documentation at every stage of the journey.',
    icon: ShieldCheck,
    detailHref: '/services/secure-handling',
  },
];
