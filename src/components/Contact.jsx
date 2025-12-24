import React from 'react';
import { contactInfo } from '../data/content';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background border-t border-white/5">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-text mb-6">Let's Work Together</h2>
        <p className="text-xl text-muted mb-12">
          I'm currently available for freelance projects and full-time opportunities.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ContactCard href={`mailto:${contactInfo.email}`} icon="📧" label="Email" value={contactInfo.email} />
          <ContactCard href={`tel:${contactInfo.phone}`} icon="📞" label="Phone" value={contactInfo.phone} />
          <ContactCard href={contactInfo.linkedin} icon="💼" label="LinkedIn" value="Connect" />
        </div>
      </div>
    </section>
  );
};

const ContactCard = ({ href, icon, label, value }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="bg-surface p-6 rounded-xl border border-white/5 hover:border-primary/50 hover:-translate-y-1 transition-all group">
    <div className="text-3xl mb-3">{icon}</div>
    <div className="font-bold text-text text-sm mb-1">{label}</div>
    <div className="text-muted text-xs break-all group-hover:text-primary transition-colors">{value}</div>
  </a>
);

export default Contact;