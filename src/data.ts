import { FloralCollection, AtelierClass } from './types';

export const collections: FloralCollection[] = [
  {
    id: 'minuit',
    name: 'Minuit',
    price: 120,
    description: 'Cream and burgundy roses in a gilded vase',
    image: 'https://cdn.midjourney.com/c637ad1d-7a8f-48cf-a139-0170c340c53e/0_0.png',
    colorNote: 'Gilded Obsidian'
  },
  {
    id: 'velours',
    name: 'Velours',
    price: 150,
    description: 'Deep velvet crimson roses tied with silk',
    image: 'https://cdn.midjourney.com/94f744b9-7429-45b6-9a8e-5b748dd1791b/0_1.png',
    colorNote: 'Bordeaux Velvet',
    highlighted: true
  },
  {
    id: 'etoile',
    name: 'Étoile',
    price: 110,
    description: 'White roses and ethereal baby\'s breath',
    image: 'https://cdn.midjourney.com/9aa60278-6abe-4db4-a4fa-68cf181ad365/0_0.png',
    colorNote: 'Starlit White'
  }
];

export const atelierClass: AtelierClass = {
  id: 'twilight_class',
  name: 'Nocturnal Atelier One-day Class',
  duration: '2.5 Hours, Twilight Sessions',
  capacity: 'Intimate groups of 4',
  price: 180,
  description: 'A sensory class exploring form, contrast, and shadow under a single light, in our quiet studio.'
};

export const ritualSteps = [
  {
    number: '01',
    title: 'Listen',
    description: 'A private consultation in our dim-lit lounge to understand the emotion you wish to convey.'
  },
  {
    number: '02',
    title: 'Curate',
    description: 'Selection of rare, night-blooming or deep-hued flora from our climate-controlled vault.'
  },
  {
    number: '03',
    title: 'Deliver',
    description: 'Hand-delivered at dusk in our signature black velvet casing, ensuring perfect condition.'
  }
];

export const footerLinks = [
  { label: 'Journal', link: '#journal' },
  { label: 'Contact', link: '#contact' },
  { label: 'Terms', link: '#terms' },
  { label: 'Privacy', link: '#privacy' }
];

export const TIME_SLOTS = [
  { id: 'twilight', label: 'Late Twilight (18:00 - 20:00)' },
  { id: 'midnight', label: 'Midnight Bloom (21:00 - 23:00)' },
  { id: 'moonlight', label: 'Moonlight Serenade (00:00 - 02:00)' }
];
