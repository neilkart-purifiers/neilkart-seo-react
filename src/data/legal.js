// Privacy and terms text. Draft wording: have it reviewed before the site goes live.
import { Clock, Copyright, Database, FileCheck, Gavel, Globe, HardDrive, Mail, Scale, Share2, Tag, Send, ShieldCheck, UserCheck } from 'lucide-react';
import { BRAND } from './content';

export const UPDATED = '15 December 2026';

const contact = { icon: Mail, title: 'Contact us', text: [`Questions about this page? Email ${BRAND.email}, call ${BRAND.phone}, or write to ${BRAND.address}.`] };

export const PRIVACY = {
  title: 'Privacy',
  accent: 'policy.',
  intro: 'What we collect on this website, why we collect it, and the choices you have.',
  sections: [
    { icon: Database, title: 'What we collect', text: ['When you fill in a callback, enquiry, contact or catalogue form, you give us details such as your name, phone number, email address, city, quantity and message. We ask only for what the form shows.'] },
    { icon: Send, title: 'How we use it', text: ['We use your details to reply to you, share catalogues and quotes, arrange demos, installation and service, and keep a record of your request. We do not sell your personal details.'] },
    { icon: HardDrive, title: 'Stored on your device', text: ['This website remembers your light or dark theme choice in your browser. We do not use advertising or analytics cookies.'] },
    { icon: Share2, title: 'Other services', text: ['Our fonts load from Google Fonts, which receives technical information such as your IP address. Links to Instagram, Facebook, YouTube and Google Maps take you to services with their own privacy policies. We may use service providers, such as an email delivery service, to receive your requests.'] },
    { icon: Clock, title: 'How long we keep it', text: ['We keep your details only for as long as we need them to handle your request, provide service or meet legal duties.'] },
    { icon: UserCheck, title: 'Your choices', text: ['You can ask us to show, correct or delete the details we hold about you, or to stop contacting you.'] },
    contact,
  ],
};

export const TERMS = {
  title: 'Terms of',
  accent: 'use.',
  intro: 'The basic terms that apply when you use this website.',
  sections: [
    { icon: Globe, title: 'Using this website', text: ['By using this website you agree to these terms. Please use it only for lawful purposes and do not try to disrupt it or misuse its forms.'] },
    { icon: Tag, title: 'Products and prices', text: ['Prices shown are MRP and, like specifications and availability, may change without notice. Photos are for illustration. Actual output depends on your water quality, pressure and use. Please confirm details with us before you buy.'] },
    { icon: FileCheck, title: 'Enquiries and orders', text: ['Sending a form is a request for information, not an order. A sale is agreed only when we confirm it with you.'] },
    { icon: ShieldCheck, title: 'Warranty and service', text: ['Warranty and service cover are set out in the documents supplied with your purifier or your service agreement. Those documents apply if they differ from anything on this website.'] },
    { icon: Copyright, title: 'Content and trademarks', text: [`The ${BRAND.name} name, logo, designs, text and images on this website belong to ${BRAND.name} or their owners. Do not copy or reuse them without written permission.`] },
    { icon: Scale, title: 'Liability', text: ['We try to keep this website accurate, but it is provided as it is. To the extent the law allows, we are not liable for loss arising from relying on it or from links to other websites.'] },
    { icon: Gavel, title: 'Governing law', text: ['These terms are governed by the laws of India. We may update them, and the date above shows the latest version.'] },
    contact,
  ],
};
