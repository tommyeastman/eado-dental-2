import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'About',
      href: getPermalink('/about-us/'),
    },
    {
      text: 'Patient Resources',
      href: getPermalink('/patient-resources/'),
    },
    {
      text: 'Locations',
      href: getPermalink('/locations/'),
    },
    {
      text: 'Services',
      href: getPermalink('/services/'),
    },
    {
      text: 'Before & Afters',
      href: getPermalink('/before-afters/'),
    },
    {
      text: 'Testimonials',
      href: getPermalink('/testimonials/'),
    },
  ],
  actions: [
    { text: 'Call Now', href: 'tel:7134742334', variant: 'secondary' as const },
    { text: 'Request Appointment', href: '/contact/', variant: 'secondary' as const },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Links',
      links: [
        { text: 'Home', href: getPermalink('/') },
        { text: 'About Us', href: getPermalink('/about-us/') },
        { text: 'Patient Resources', href: getPermalink('/patient-resources/') },
        { text: 'Testimonials', href: getPermalink('/testimonials/') },
        { text: 'Blog', href: getPermalink('/blog/') },
        { text: 'Contact', href: getPermalink('/contact/') },
      ],
    },
    {
      title: 'Contact',
      links: [
        { text: '<strong>Eado</strong>' },
        { text: '<a href="tel:+17134742334">(713) 474-2334</a>' },
        { text: '<a href="https://maps.app.goo.gl/StaW49umBTLwcnkq9" target="_blank">2240 Navigation Blvd. Suite 300<br>Houston, TX 77003</a>' },
        { text: '&nbsp;' },
        { text: '<strong>Eado - Northside</strong>' },
        { text: '<a href="tel:+13463482442">(346) 348-2442</a>' },
        { text: '<a href="https://maps.app.goo.gl/SUYHM6GjwGAqsNBY8" target="_blank">1102 Pinemont Dr, Suite I<br>Houston, TX 77018</a>' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Privacy Policy', href: getPermalink('/privacy-policy/') },
    { text: 'Terms & Conditions', href: getPermalink('/terms-conditions/') },
  ],
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/EaDoDental/' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/eadofamilydental/' },
    { ariaLabel: 'Twitter', icon: 'tabler:brand-x', href: 'https://twitter.com/eadodental' },
  ],
  footNote: `
    © Copyright EaDo Family Dental 2026 · Website by <a class="text-muted hover:underline" href="http://wonderistagency.com" target="_blank">Wonderist Agency</a>
  `,
};
