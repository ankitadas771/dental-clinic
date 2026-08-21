"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  X,
  Zap,
} from "lucide-react";

const phone = "+91 98300 00000";
const whatsappNumber = "919830000000";
const reasons = [
  "Tooth Pain / Emergency",
  "Root Canal",
  "Implants & Dentures",
  "Teeth Whitening",
  "General Checkup",
];
const services = [
  {
    title: "Single-Visit Painless Root Canal",
    short: "Root Canal Therapy",
    description:
      "High-precision rotary micro-endodontics for quick pain relief without multiple visits.",
    badge: "Most Requested",
    duration: "45 Mins",
    icon: Zap,
  },
  {
    title: "Dental Implants & Fixed Teeth",
    short: "Implants & Fixed Teeth",
    description:
      "Natural-looking, permanent tooth replacement using biocompatible titanium implants.",
    badge: "Permanent Solution",
    duration: "2–3 Visits",
    icon: ShieldCheck,
  },
  {
    title: "Smile Design & Teeth Whitening",
    short: "Smile Design",
    description:
      "Advanced laser whitening and porcelain veneers to restore stained or chipped teeth.",
    badge: "Cosmetic Care",
    duration: "60 Mins",
    icon: Sparkles,
  },
  {
    title: "Full & Partial Dentures",
    short: "Dentures",
    description:
      "Custom-fitted, lightweight dentures designed for comfortable chewing and natural facial structure.",
    badge: "Senior Care",
    duration: "Custom",
    icon: HeartPulse,
  },
  {
    title: "Painless Tooth Extraction & Wisdom Teeth",
    short: "Tooth Extraction",
    description:
      "Gentle extractions using local anesthesia with minimal recovery downtime.",
    badge: "Emergency Care",
    duration: "30 Mins",
    icon: Stethoscope,
  },
  {
    title: "Scaling, Polishing & Gum Care",
    short: "Gum Care",
    description:
      "Deep ultrasonic cleaning to remove plaque, prevent bad breath, and stop gum bleeding.",
    badge: "Preventative",
    duration: "30 Mins",
    icon: Check,
  },
];
const testimonials = [
  {
    name: "Anirban Sengupta",
    location: "Garia Station Road",
    service: "Single-Visit Root Canal",
    review:
      "I was terrified of getting a root canal due to past experiences, but Dr. Gautam Roy made the whole process completely painless. He explained every step clearly. Highly recommended for anyone in Garia!",
  },
  {
    name: "Sampa Banerjee",
    location: "Kalibazar, Garia",
    service: "Dental Implants & Dentures",
    review:
      "Got full upper implants done for my mother. Dr. Roy treated us with extreme patience and care. The clinic in Kalibazar is spotless, clean, and uses very modern machinery.",
  },
  {
    name: "Debolina Mukherjee",
    location: "Patuli, Kolkata",
    service: "Teeth Whitening & Polishing",
    review:
      "Booked an appointment through WhatsApp and got a slot instantly without any waiting time. Dr. Roy is extremely polite and does not suggest unnecessary treatments.",
  },
];
const faqs = [
  [
    "How quickly can I be seen for a dental emergency?",
    "We keep same-day slots available for urgent tooth pain, swelling, and broken teeth. WhatsApp us and we will confirm the earliest suitable appointment.",
  ],
  [
    "Is a root canal really painless?",
    "With modern rotary technology, local anesthesia, and a gentle step-by-step approach, most patients feel little to no discomfort during treatment.",
  ],
  [
    "What is the consultation fee?",
    "A first consultation is ₹500, which includes a thorough examination and treatment plan. We explain all costs before beginning treatment.",
  ],
  [
    "How do you maintain sterilization?",
    "Every instrument follows a documented autoclave cycle. We use sealed packs, disposable barriers, and strict surface disinfection between patients.",
  ],
];

function WhatsAppIcon() {
  return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
}

export default function Page() {
  const [openBooking, setOpenBooking] = useState(false);
  const [selectedService, setSelectedService] = useState("General Checkup");
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [slide, setSlide] = useState(0);

  function openModal(service = "General Checkup") {
    setSelectedService(service);
    setOpenBooking(true);
  }
  function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `*NEW APPOINTMENT REQUEST - DENTAL CLINIC BY DOC Gautam ROY*\n*Patient Name:* ${form.get("name")}\n*Phone:* ${form.get("phone")}\n*Reason:* ${form.get("reason")}\n*Preferred Date:* ${form.get("date")}\n*Slot:* ${form.get("slot")}\n*Location:* Kalibazar, Garia`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setOpenBooking(false);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pb-20 md:pb-0">
      <div className="utility-bar">
        <div className="shell flex items-center justify-between gap-4">
          <span>
            <MapPin /> Kalibazar, Garia, Kolkata <i /> <Clock3 /> Mon–Sat: 9 AM
            – 8 PM
          </span>
          <span className="hidden sm:flex items-center gap-4">
            <b className="emergency">
              <HeartPulse /> Emergency care available
            </b>
            <a href={`tel:${phone.replaceAll(" ", "")}`}>
              <Phone /> {phone}
            </a>
            <b className="status">
              <span /> WhatsApp online
            </b>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-wrap">
          <a href="#top" className="brand">
            <span className="brand-mark">
              <ShieldCheck />
            </span>
            <span>
              Dental Clinic <small>by Dr. Gautam Roy</small>
            </span>
          </a>
          <nav
            className={menuOpen ? "nav-links open" : "nav-links"}
            aria-label="Primary navigation"
          >
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#doctor" onClick={() => setMenuOpen(false)}>
              Meet Dr. Roy
            </a>
            <a href="#stories" onClick={() => setMenuOpen(false)}>
              Testimonials
            </a>
            <a href="#results" onClick={() => setMenuOpen(false)}>
              Before & After
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
            <a href="#location" onClick={() => setMenuOpen(false)}>
              Location
            </a>
          </nav>
          <button
            className="button button-green nav-cta"
            onClick={() => openModal()}
          >
            <WhatsAppIcon /> Book via WhatsApp
          </button>
          <button
            className="menu-button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="shell hero-grid">
          <div className="hero-doctor-intro">
            <div className="hero-doctor-photo">
              <img
                src="/smile.jpg"
                alt="Dr. Gautam Roy smiling in his dental clinic"
                style={{ transform: 'scale(1.15)', transformOrigin: 'center' }}
              />
              <span className="hero-photo-badge">
                <ShieldCheck /> 15+ years of trusted care
              </span>
            </div>
            <div className="hero-doctor-copy">
              <div className="eyebrow">
                <span /> Visit us in Kalibazar, Garia
              </div>
              <h1>
                Your Smile. <em>Our Responsibility.</em>
              </h1>
              <p>
                Thoughtful, painless dental care by the neighbourhood dentist
                families across Kalibazar and Garia trust.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-outline button-large"
                  href="#doctor"
                >
                  Know Dr. Roy <ArrowRight />
                </a>
                <a
                  className="button button-outline button-large"
                  href={`tel:${phone.replaceAll(" ", "")}`}
                >
                  <Phone /> Call clinic
                </a>
              </div>
              <div className="proof-row">
                <div className="avatar-stack">
                  <span>AS</span>
                  <span>SB</span>
                  <span>DM</span>
                  <b>+2k</b>
                </div>
                <div>
                  <div className="stars">
                    ★★★★★ <strong>4.9/5</strong>
                  </div>
                  <small>Loved by families across Garia</small>
                </div>
              </div>
            </div>
          </div>
          <BookingCard onBook={openModal} />
        </div>
      </section>

      <section className="trust-strip">
        <div className="shell trust-grid">
          <div>
            <Award />
            <span>
              <b>15+ years</b>
              <small>of trusted care</small>
            </span>
          </div>
          <div>
            <ShieldCheck />
            <span>
              <b>Advanced equipment</b>
              <small>for precise treatment</small>
            </span>
          </div>
          <div>
            <HeartPulse />
            <span>
              <b>Gentle by design</b>
              <small>care for anxious patients</small>
            </span>
          </div>
          <div>
            <MessageCircle />
            <span>
              <b>WhatsApp support</b>
              <small>quick, clear replies</small>
            </span>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Care that fits your life</div>
              <h2>Everything your smile needs.</h2>
            </div>
            <p>
              From a sudden toothache to a complete smile transformation, we
              make every visit comfortable, transparent, and focused on you.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  className="service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <div className="service-icon">
                    <Icon />
                  </div>
                  <div className="service-top">
                    <span>{service.badge}</span>
                    <small>
                      <Clock3 /> {service.duration}
                    </small>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button onClick={() => openModal(service.short)}>
                    Book this service <ArrowRight />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="doctor-section" id="doctor">
        <div className="shell doctor-grid">
          <div className="doctor-photo">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=85"
              alt="Dr. Gautam Roy smiling in his dental clinic"
            />
            <div className="photo-caption">
              <b>“Your comfort comes first.”</b>
              <span>— Dr. Gautam Roy</span>
            </div>
          </div>
          <div className="doctor-copy">
            <div className="eyebrow">Meet your dentist</div>
            <h2>
              Your Smile. <em>Our Responsibility.</em>
            </h2>
            <p>
              Dr. Gautam Roy brings more than 15 years of experience to every
              appointment. His approach is simple: listen carefully, explain
              clearly, and treat only what you need.
            </p>
            <div className="credentials">
              <div>
                <b>15+</b>
                <span>Years of experience</span>
              </div>
              <div>
                <b>BDS, MDS</b>
                <span>Advanced clinical training</span>
              </div>
              <div>
                <b>2,000+</b>
                <span>Smiles cared for</span>
              </div>
            </div>
            <ul>
              <li>
                <Check /> Personalized treatment plans
              </li>
              <li>
                <Check /> Modern, hygienic clinic environment
              </li>
              <li>
                <Check /> No surprise treatments or costs
              </li>
            </ul>
            <button className="text-button" onClick={() => openModal()}>
              Book a consultation <ArrowRight />
            </button>
          </div>
        </div>
      </section>

      <section className="section results-section" id="results">
        <div className="shell">
          <div className="section-heading centered">
            <div>
              <div className="eyebrow">Real treatment outcomes</div>
              <h2>Small changes. Big confidence.</h2>
            </div>
            <p>
              Every smile tells a different story. See the kind of thoughtful,
              natural results we work towards together.
            </p>
          </div>
          <div className="results-card">
            <div 
  className="result-image overflow-hidden rounded-2xl relative" 
  style={{ width: "100%", minHeight: "550px" }}
>
  <img
    src={slide === 0 ? "/lady2.png" : "/man.png"}
    alt="Dental treatment result"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "contain",
      objectPosition: "center"
    }}
  />
              <div className="result-label before">Before</div>
              <div className="result-label after">After</div>
              <div className="slider-controls">
                <button
                  aria-label="Previous result"
                  onClick={() => setSlide((slide + 1) % 2)}
                >
                  <ChevronLeft />
                </button>
                <button
                  aria-label="Next result"
                  onClick={() => setSlide((slide + 1) % 2)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
            <div className="result-copy">
              <span className="result-number">0{slide + 1} / 02</span>
              <h3>
                {slide === 0
                  ? "A brighter, more confident smile"
                  : "Comfort restored, naturally"}
              </h3>
              <p>
                {slide === 0
                  ? "Professional whitening and edge bonding helped this patient feel ready for every photograph."
                  : "A carefully planned fixed-tooth treatment restored function while keeping the smile beautifully natural."}
              </p>
              <div className="result-meta">
                <span>
                  <Check /> Personalized plan
                </span>
                <span>
                  <Check /> Natural-looking finish
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stories-section" id="stories">
        <div className="shell">
          <div className="section-heading centered">
            <div>
              <div className="eyebrow">Patient stories</div>
              <h2>Kind words from our community.</h2>
            </div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial" key={item.name}>
                <div className="stars">★★★★★</div>
                <p>“{item.review}”</p>
                <div className="testimonial-foot">
                  <div className="person-avatar">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <b>{item.name}</b>
                    <small>{item.location}</small>
                  </div>
                  <span className="verified">
                    <Check /> Verified patient
                  </span>
                </div>
                <small className="service-tag">{item.service}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="shell faq-grid">
          <div>
            <div className="eyebrow">Good to know</div>
            <h2>Questions, answered.</h2>
            <p>
              We want you to feel informed and at ease before you step through
              our doors.
            </p>
            <button className="button button-green" onClick={() => openModal()}>
              Ask us on WhatsApp <WhatsAppIcon />
            </button>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <div className="faq-item" key={question}>
                <button
                  onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                  aria-expanded={faqOpen === index}
                >
                  <span>{question}</span>
                  {faqOpen === index ? <X /> : <ChevronDown />}
                </button>
                <AnimatePresence>
                  {faqOpen === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <p>{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="location-section" id="location">
        <div className="shell location-grid">
          <div className="map-placeholder overflow-hidden p-0 h-[380px] w-full rounded-2xl">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.3990277462754!2d88.38199327528658!3d22.451634637393024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02719662aa76a5%3A0xcd096aa9730d4f11!2sMrittika%2C%20Ramkrishna%20Nagar%20Rd%2C%20Pearabagan%2C%20Kamdahari%2C%20Rajpur%20Sonarpur%2C%20West%20Bengal%20700153!5e0!3m2!1sen!2sin!4v1787296495362!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  />
</div>
          
          <div className="location-copy">
            <div className="eyebrow">Come say hello</div>
            <h2>Right where Garia feels like home.</h2>
            <div className="location-details">
              <p>
                <MapPin />
                <span>
                  <b>Dental Clinic by Doc Gautam Roy</b>Mrittika, Ramkrishna Nagar Rd, Pearabagan, Kamdahari, Rajpur Sonarpur, West Bengal 700153
                </span>
              </p>
              <p>
                <Clock3 />
                <span>
                  <b>Clinic hours</b>Monday – Saturday, 9 AM – 8 PM
                </span>
              </p>
              <p>
                <Phone />
                <span>
                  <b>Call us directly</b>
                  <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
                </span>
              </p>
            </div>
            <div className="hero-actions">
             <a
  className="button button-navy"
  href="https://www.google.com/maps/place/Mrittika,+Ramkrishna+Nagar+Rd,+Pearabagan,+Kamdahari,+Rajpur+Sonarpur,+West+Bengal+700153/@22.4516346,88.3819933,17z"
  target="_blank"
  rel="noreferrer"
>
  Get directions <ArrowRight />
</a>
              <button
                className="button button-outline"
                onClick={() => openModal()}
              >
                Book a visit
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <div className="brand footer-brand">
            <span className="brand-mark">
              <ShieldCheck />
            </span>
            <span>
              Dental Clinic <small>by Doc Gautam Roy</small>
            </span>
          </div>
          <p>
            Thoughtful dental care for the whole family, right here in
            Kalibazar.
          </p>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#doctor">About Dr. Roy</a>
            <a href="#faq">FAQ</a>
            <a href={`tel:${phone.replaceAll(" ", "")}`}>Contact</a>
          </div>
          <small className="copyright">
            © 2025 Dental Clinic by Doc Gautam Roy. All rights reserved.
          </small>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with the clinic on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
      <div className="mobile-bar">
        <a href={`tel:${phone.replaceAll(" ", "")}`}>
          <Phone /> Call clinic
        </a>
        <button onClick={() => openModal()}>
          <WhatsAppIcon /> WhatsApp booking
        </button>
      </div>

      <AnimatePresence>
        {openBooking && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) =>
              e.target === e.currentTarget && setOpenBooking(false)
            }
          >
            <motion.div
              className="booking-modal"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
            >
              <button
                className="modal-close"
                aria-label="Close booking dialog"
                onClick={() => setOpenBooking(false)}
              >
                <X />
              </button>
              <div className="eyebrow">Let&apos;s find your slot</div>
              <h2 id="booking-title">Book your visit on WhatsApp.</h2>
              <p>
                Share a few details and we&apos;ll help confirm the best time
                for you.
              </p>
              <form onSubmit={submitBooking}>
                <label>
                  Patient full name
                  <input required name="name" placeholder="Your name" />
                </label>
                <label>
                  Phone number
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                  />
                </label>
                <label>
                  Reason for visit
                  <select
                    required
                    name="reason"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                  >
                    {reasons.map((reason) => (
                      <option key={reason}>{reason}</option>
                    ))}
                    {services.map((service) => (
                      <option key={service.short}>{service.short}</option>
                    ))}
                  </select>
                </label>
                <div className="form-row">
                  <label>
                    Preferred date
                    <input required name="date" type="date" />
                  </label>
                  <label>
                    Preferred slot
                    <select required name="slot">
                      <option>Morning (9 AM – 1 PM)</option>
                      <option>Evening (4 PM – 8 PM)</option>
                    </select>
                  </label>
                </div>
                <button
                  className="button button-green button-large"
                  type="submit"
                >
                  Continue to WhatsApp <WhatsAppIcon />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function BookingCard({ onBook }: { onBook: (service?: string) => void }) {
  const [reason, setReason] = useState(reasons[0]);
  return (
    <div className="booking-card">
      <div className="booking-card-head">
        <div>
          <span className="mini-label">QUICK BOOKING</span>
          <h2>Let&apos;s get you smiling.</h2>
        </div>
        <div className="booking-pulse">
          <span />
        </div>
      </div>
      <p>Choose a reason for your visit. We&apos;ll take it from there.</p>
      <label>
        Reason for visit
        <select value={reason} onChange={(e) => setReason(e.target.value)}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label>
        Preferred time slot
        <select>
          <option>Morning · 9 AM – 1 PM</option>
          <option>Evening · 4 PM – 8 PM</option>
        </select>
      </label>
      <button
        className="button button-navy button-large"
        onClick={() => onBook(reason)}
      >
        Continue to booking <ArrowRight />
      </button>
      <small>
        <ShieldCheck /> No commitment. We&apos;ll confirm your slot.
      </small>
    </div>
  );
}
