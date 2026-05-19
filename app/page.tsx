import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Features } from '@/components/features';
import { BookingForm } from '@/components/booking-form';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';
import { WhatsAppButton } from '@/components/whatsapp-button';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Features />
      <BookingForm />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
