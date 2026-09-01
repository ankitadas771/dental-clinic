"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Clock3,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from "lucide-react";

const phone = "+91 8617777344";
const whatsappNumber = "9830288755";

const reasons = [
  "Tooth Pain / Emergency",
  "Root Canal",
  "Dentures",
  "Teeth Whitening",
  "General Checkup",
];

const services = [
  {
    title: "R.C.T (Root Canal Treatment) & Crowning",
    short: "Root Canal",
    description:
      "Gentle, single-visit root canal treatment with modern rotary technology and local anesthesia for a painless experience.",
    badge: "Most Requested",
    duration: "4 Visits",
    icon: Zap,
  },
  {
    title: "Orthodontia (Correction of malaligned teeth)",
    short: "Orthodontia",
    description:
      "Straighten teeth and correct bite issues with clear aligners or braces for a confident smile.",
    badge: "Handled With Care",
    duration: "Custom",
    icon: Zap,
  },
  {
    title: "Fixed Teeth (Crown & Bridge)",
    short: "Fixed Teeth",
    description:
      "Custom-fitted crowns and bridges for a natural-looking smile.",
    badge: "Permanent Solution",
    duration: "Custom",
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
    title: "Full & Partial Dentures (Both Indian & Imported)",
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
    title: "Scaling & Gum Care",
    short: "Gum Care",
    description:
      "Deep ultrasonic cleaning to remove plaque, prevent bad breath, and stop gum bleeding.",
    badge: "Preventative",
    duration: "30 Mins",
    icon: Check,
  },
];

const faqs = [
  [
    "How quickly can I be seen for a dental emergency?",
    "We keep slots available for urgent tooth pain, swelling, and broken teeth. WhatsApp us and we will confirm the earliest appointment.",
  ],
  [
    "Is a root canal really painless?",
    "With modern rotary technology, local anesthesia, and a gentle step-by-step approach, most patients feel little to no discomfort during treatment.",
  ],
  [
    "What is the consultation fee?",
    "Consulsation fee starting from Rs. 500/-, After a thorough examination and treatment plan. We explain all costs before beginning treatment.",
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

  // Booking Slot State (Evening Only)
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  // Helper to determine day & clinic location based on schedule (6 PM - 9 PM)
  const getSlotDetails = (dateStr: string) => {
    if (!dateStr) return { dayName: "", dayIndex: -1, clinicName: "", clinicAddress: "" };

    const [year, month, day] = dateStr.split("-").map(Number);
    const dateObj = new Date(year, month - 1, day);
    const dayIndex = dateObj.getDay(); // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
    const dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    let clinicName = "Kalibazar (Mrittika Clinic)";
    let clinicAddress = "Mrittika, Ramkrishna Nagar Rd, Pearabagan, Kamdahari, Rajpur Sonarpur, Kolkata 700153";

    // Tue (2), Thu (4), Sat (6) -> Golf Green Medical Centre
    if ([2, 4, 6].includes(dayIndex)) {
      clinicName = "Golf Green Medical Centre";
      clinicAddress = "Ph-IV A, Golf Green Complex, Kolkata 700095";
    }

    return {
      dayName: dayNames[dayIndex],
      dayIndex,
      clinicName,
      clinicAddress,
    };
  };

  const { dayName, clinicName, clinicAddress } = getSlotDetails(selectedDate);

  const eveningTimes = [
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
  ];

  function openModal(service = "General Checkup") {
    setSelectedService(service);
    setOpenBooking(true);
  }

  function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const message = `*NEW APPOINTMENT REQUEST - DENTAL CLINIC BY Dr. Gautam Roy*\n*Patient Name:* ${form.get(
      "name"
    )}\n*Phone:* ${form.get("phone")}\n*Reason:* ${form.get(
      "reason"
    )}\n*Date:* ${selectedDate} (${dayName})\n*Slot:* Evening - ${selectedTime}\n*Clinic Location:* ${clinicName}\n*Address:* ${clinicAddress}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpenBooking(false);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pb-20 md:pb-0">
      {/* Top Utility Bar */}
      <div className="utility-bar">
        <div className="shell flex items-center justify-between gap-4">
          <span>
            <MapPin /> Kalibazar & Golf Green, Kolkata <i /> <Clock3 /> Evening Hours: 6:00 PM – 9:00 PM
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

      {/* Header Navigation */}
      <header className="site-header">
        <div className="shell nav-wrap">
          <a href="#top" className="brand">
            <img 
    src="/logo2.png" 
    alt="G.R. Dental Care Logo" 
    style={{ height: "48px", width: "auto", objectFit: "contain" }} 
  />
          
            <span>
              G.R. DENTAL CARE <small>by Dr. Gautam Roy</small>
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
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
            <a href="#location" onClick={() => setMenuOpen(false)}>
              Locations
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

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="shell hero-grid">
          <div className="hero-doctor-intro">
            <div className="hero-doctor-photo">
              <img
                src="/smile.jpg"
                alt="Dr. Gautam Roy smiling in his dental clinic"
                style={{ transform: "scale(1.15)", transformOrigin: "center" }}
              />
              <span className="hero-photo-badge">
                <ShieldCheck /> 32+ years of trusted care
              </span>
            </div>
            <div className="hero-doctor-copy">
              <div className="eyebrow">
                <span /> Kalibazar & Golf Green Clinics
              </div>
              <h1>
                Your Smile. <em>Our Responsibility.</em>
              </h1>
             <p>
  Thoughtful, painless dental care by Dr. Gautam Roy across two convenient locations in Garia and Golf Green.
</p>
<p>
  <span style={{ color: '#0d9448' }}>
    Fees starting just at ₹499.
  </span>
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
                  <small>Loved by families across Kolkata</small>
                </div>
              </div>
            </div>
          </div>
          <BookingCard onBook={openModal} />
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="shell trust-grid">
          <div>
            <Award />
            <span>
              <b>32+ years</b>
              <small>of trusted experience</small>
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
              <small>painless procedures</small>
            </span>
          </div>
          <div>
            <MessageCircle />
            <span>
              <b>WhatsApp support</b>
              <small>quick appointment booking</small>
            </span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" id="services">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Care that fits your life</div>
              <h2>Everything your smile needs.</h2>
            </div>
            <p>
              From root canals to orthodontia, we offer comprehensive dental care across both clinic locations.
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

      {/* Doctor Section */}
      <section className="doctor-section" id="doctor">
        <div className="shell doctor-grid">
          <div className="doctor-photo">
            <img
              src="/drgautam.jpeg"
              alt="Dr. Gautam Roy"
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
              Dr. Gautam Roy brings 32+ years of clinical experience. He practices in the evening at Kalibazar (Mrittika) and Golf Green Medical Centre.
            </p>
            <div className="credentials">
              <div>
                <b>32+</b>
                <span>Years of experience</span>
              </div>
              <div>
                <b>BDS (CAL)</b>
                <span>Consultant Dental Surgeon</span>
              </div>
              <div>
                <b>2 Clinics</b>
                <span>Kalibazar & Golf Green</span>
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
                <Check /> Transparent pricing with no hidden costs
              </li>
            </ul>
            <button className="text-button" onClick={() => openModal()}>
              Book a consultation <ArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section" id="faq">
        <div className="shell faq-grid">
          <div>
            <div className="eyebrow">Good to know</div>
            <h2>Questions, answered.</h2>
            <p>
              We want you to feel informed and at ease before you step through our doors.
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

      {/* LOCATION 1: KALIBAZAR (MRITTIKA) */}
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
            <div className="eyebrow">Kalibazar Clinic</div>
            <h2>Mrittika Clinic, Garia</h2>
            <div className="location-details">
              <p>
                <MapPin />
                <span>
                  <b>Dental Clinic by Dr. Gautam Roy</b>Mrittika, Ramkrishna
                  Nagar Rd, Pearabagan, Kamdahari, Rajpur Sonarpur, West Bengal
                  700153
                </span>
              </p>
              <p>
                <Clock3 />
                <span>
                  <b>Evening Hours</b>Monday, Wednesday, Friday, Sunday: 6:00 PM – 9:00 PM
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
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION 2: GOLF GREEN MEDICAL CENTRE */}
      <section className="location-section" id="golfgreen" style={{ paddingTop: 0 }}>
        <div className="shell location-grid">
          <div className="map-placeholder overflow-hidden p-0 h-[380px] w-full rounded-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.273188981442!2d88.3615!3d22.4947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02712555555555%3A0x123456789abcdef!2sGolf%20Green%20Medical%20Centre!5e0!3m2!1sen!2sin!4v1787296495362!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="location-copy">
            <div className="eyebrow">Golf Green Clinic</div>
            <h2>Golf Green Medical Centre</h2>
            <div className="location-details">
              <p>
                <MapPin />
                <span>
                  <b>Dental Clinic by Dr. Gautam Roy</b>Ph-IV A, Golf Green Complex, Kolkata - 700 095
                </span>
              </p>
              <p>
                <Clock3 />
                <span>
                  <b>Evening Hours</b>Tuesday, Thursday, Saturday: 6:00 PM – 9:00 PM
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
                href="https://maps.google.com/?q=Golf+Green+Medical+Centre+Kolkata"
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="shell footer-grid">
          <div className="brand footer-brand">
                   <img 
    src="/logo.png" 
    alt="GR Dental Care Logo" 
    style={{ height: "48px", width: "auto", objectFit: "contain" }} 
  />
        
            <span>
              G.R. DENTAL CLINIC <small>by Dr. Gautam Roy</small>
            </span>
          </div>
          <p>
               <a
          href="https://www.dynoflix.com"
          target="_blank"
          rel="noreferrer"
         style={{
    fontWeight: "800",
    letterSpacing: "-0.02em",
    background: "linear-gradient(135deg, #0d9488 0%, #2563eb 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textDecoration: "none",
    pointerEvents: "auto",
  }}
        >
          Developed and maintained by Dynoflix
        </a>
            
          </p>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#doctor">About Dr. Roy</a>
            <a href="#location">Locations</a>
            <a href={`tel:${phone.replaceAll(" ", "")}`}>Contact</a>
          </div>
          <small className="copyright">
            © 2025 Dental Clinic by Dr. Gautam Roy. All rights reserved.
          </small>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with the clinic on WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      {/* Mobile Sticky Bar */}
      <div className="mobile-bar">
        <a href={`tel:${phone.replaceAll(" ", "")}`}>
          <Phone /> Call clinic
        </a>
        <button onClick={() => openModal()}>
          <WhatsAppIcon /> WhatsApp booking
        </button>
      </div>

      {/* Booking Modal */}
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
                Share a few details and we&apos;ll help confirm your slot.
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

                {/* SLOT PICKER */}
                <div
                  className="booking-slot-picker"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    margin: "12px 0",
                  }}
                >
                  {/* 1. DATE PICKER */}
                  <label style={{ fontWeight: "600", fontSize: "14px" }}>
                    Preferred Date
                    <input
                      required
                      name="date"
                      type="date"
                      value={selectedDate}
                      style={{
                        width: "100%",
                        padding: "8px",
                        marginTop: "4px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                      }}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSelectedTime("");
                      }}
                    />
                  </label>

                  {/* AUTOMATIC CLINIC & DAY DETECTED BADGE */}
                  {selectedDate && (
                    <div
                      style={{
                        padding: "10px",
                        borderRadius: "8px",
                        background: "#f0fdf4",
                        border: "1px solid #bbf7d0",
                        fontSize: "13px",
                      }}
                    >
                      <b style={{ color: "#166534" }}>🗓️ Day: {dayName}</b> (Evening 6 PM – 9 PM)
                      <br />
                      <strong style={{ color: "#0d9488" }}>🏥 Clinic Location: {clinicName}</strong>
                      <br />
                      <span style={{ color: "#64748b", fontSize: "11px" }}>{clinicAddress}</span>
                    </div>
                  )}

                  {/* 2. EXACT EVENING TIME CHIPS */}
                  {selectedDate && (
                    <div>
                      <label
                        style={{
                          fontWeight: "600",
                          fontSize: "14px",
                          display: "block",
                          marginBottom: "6px",
                        }}
                      >
                        Select Time Slot
                      </label>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: "6px",
                        }}
                      >
                        {eveningTimes.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            style={{
                              padding: "6px",
                              borderRadius: "4px",
                              border:
                                selectedTime === time
                                  ? "2px solid #0d9488"
                                  : "1px solid #ddd",
                              background:
                                selectedTime === time ? "#0d9488" : "#fff",
                              color: selectedTime === time ? "#fff" : "#333",
                              fontSize: "12px",
                              cursor: "pointer",
                            }}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  className="button button-green button-large"
                  type="submit"
                  disabled={!selectedDate || !selectedTime}
                  style={{
                    opacity: (!selectedDate || !selectedTime) ? 0.6 : 1,
                    cursor: (!selectedDate || !selectedTime) ? "not-allowed" : "pointer",
                  }}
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
        <select disabled>
          <option>Evening · 6 PM – 9 PM</option>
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