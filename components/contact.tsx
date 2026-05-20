'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const address =
  'C301 Avon plaza co op housing soc, Bldg no 1, Shreeji park, Thakur complex, Kandivali East';
const encodedAddress = encodeURIComponent(address);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
const mapsEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Have questions? Reach out to us through any of these channels
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Phone,
              title: 'Phone',
              content: '99690 24201',
              link: 'tel:+919969024201',
              linkText: 'Call Now',
            },
            {
              icon: MessageCircle,
              title: 'WhatsApp',
              content: '99690 24201',
              link: 'https://wa.me/919969024201',
              linkText: 'Chat Now',
            },
            {
              icon: MapPin,
              title: 'Location',
              content: address,
              link: mapsUrl,
              linkText: 'Get Directions',
            },
            {
              icon: Clock,
              title: 'Timing',
              content: 'Mon - Sat: 7AM - 9PM',
              link: null,
              linkText: null,
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-6 rounded-2xl border border-border hover:shadow-lg transition-shadow"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
              >
                <item.icon className="w-7 h-7 text-primary" />
              </motion.div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{item.content}</p>
              {item.link && (
                <Link
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-primary font-medium text-sm hover:underline inline-flex items-center gap-1"
                >
                  {item.linkText}
                  <span>→</span>
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Map Embed */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mt-12 rounded-3xl overflow-hidden border border-border shadow-lg"
        >
          <iframe
            src={mapsEmbedUrl}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Deepak Tutorials Location"
            className="w-full"
          />
          <Link
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${address} in Google Maps`}
            className="absolute inset-0"
          />
        </motion.div>
      </div>
    </section>
  );
}
