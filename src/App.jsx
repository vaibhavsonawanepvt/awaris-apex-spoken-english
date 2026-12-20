import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import {
  BATCH_TIMINGS,
  BUSINESS_INFO,
  COURSE_CATEGORIES,
  COURSES,
  FAQS,
  GOAL_MATCHES,
  JOURNEY_STEPS,
  STATS,
  TESTIMONIALS,
} from './data/courses';
import {
  ApexLogo,
  ArrowRightIcon,
  CheckCircleIcon,
  CloseIcon,
  GlobeIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  SparkleIcon,
  WhatsAppIcon,
} from './components/Icons';
import { LeadForm } from './components/LeadForm';

const CURRENT_YEAR = new Date().getFullYear();

function AnimatedStat({ value, suffix, label }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frameId;
    const animateCount = () => {
      const duration = 1100;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(eased * value));
        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        }
      };

      frameId = requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      animateCount();
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCount();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value]);

  return (
    <div ref={ref} className="stat-item">
      <span className="stat-item__value">
        {displayValue.toLocaleString('en-IN')}
        {suffix}
      </span>
      <span className="stat-item__label">{label}</span>
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].title);
  const [selectedBatch, setSelectedBatch] = useState('Morning Batch');
  const [activeGoalId, setActiveGoalId] = useState(GOAL_MATCHES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  // Sticky navbar scroll state + active section highlight
  useEffect(() => {
    const sectionIds = ['#home', '#about', '#courses', '#method', '#testimonials', '#contact'];
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 130;

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.querySelector(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory]);

  // Lock body scroll & handle Escape key when modal or mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || demoModalOpen ? 'hidden' : '';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDemoModalOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen, demoModalOpen]);

  const filteredCourses =
    activeCategory === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory);

  const handleEnquireCourse = (courseTitle) => {
    setSelectedCourse(courseTitle);
    setDemoModalOpen(true);
  };

  const handleSelectBatch = (batchName) => {
    setSelectedBatch(batchName);
    setDemoModalOpen(true);
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    setActiveSection('#home');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeGoal = GOAL_MATCHES.find((g) => g.id === activeGoalId) || GOAL_MATCHES[0];

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Sir', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Methodology', href: '#method' },
    { label: 'Results', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="app-shell">
      {/* Top Announcement Strip */}
      <div className="top-bar">
        <div className="container top-bar__inner">
          <div className="top-bar__left">
            <span className="top-bar__loc">
              <MapPinIcon size={14} />
              {BUSINESS_INFO.city}, Maharashtra
            </span>
            <span className="top-bar__divider">•</span>
            <span className="top-bar__notice">
              <span className="live-dot" aria-hidden="true" />
              New Batch Admissions Open — Only 20 Seats/Batch
            </span>
          </div>
          <div className="top-bar__right">
            <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="top-bar__phone">
              <PhoneIcon size={13} />
              {BUSINESS_INFO.primaryPhone}
            </a>
            <span className="top-bar__divider">|</span>
            <a href={`tel:${BUSINESS_INFO.secondaryPhone}`} className="top-bar__phone">
              {BUSINESS_INFO.secondaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation */}
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="brand"
            aria-label="Awari's APEX Spoken English Home"
            onClick={scrollToTop}
          >
            <ApexLogo />
            <div className="brand__text">
              <span className="brand__name">
                Awari&apos;s <span className="brand__apex">APEX</span>
              </span>
              <span className="brand__sub">Spoken English • Sangamner</span>
            </div>
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === item.href ? 'is-active' : ''}`}
                onClick={
                  item.href === '#home'
                    ? scrollToTop
                    : () => setActiveSection(item.href)
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                "*AWARI'S APEX SPOKEN ENGLISH (SANGAMNER)*\n\nHello *Prof. Awari Sir*,\nI would like to know about *Spoken English batches*, *timings* & *admission details*. Thank you!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp-ghost nav-wa-btn"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={18} />
              <span className="nav-wa-text">WhatsApp</span>
            </a>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setDemoModalOpen(true)}
            >
              Enquire Now
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-drawer-backdrop ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-drawer__head">
            <div className="brand">
              <ApexLogo />
              <div className="brand__text">
                <span className="brand__name">
                  Awari&apos;s <span className="brand__apex">APEX</span>
                </span>
                <span className="brand__sub">Way Towards Success</span>
              </div>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              aria-label="Close navigation menu"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <CloseIcon size={22} />
            </button>
          </div>
          <nav className="mobile-drawer__links">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className={`mobile-drawer__link ${activeSection === item.href ? 'is-active' : ''}`}
                onClick={
                  item.href === '#home'
                    ? scrollToTop
                    : () => {
                        setActiveSection(item.href);
                        setMobileMenuOpen(false);
                      }
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-drawer__cta">
            <button
              type="button"
              className="btn btn-primary btn-full btn-lg"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => {
                setMobileMenuOpen(false);
                setDemoModalOpen(true);
              }}
            >
              Enquire for Admission
            </button>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                "*AWARI'S APEX SPOKEN ENGLISH (SANGAMNER)*\n\nHello *Prof. Awari Sir*,\nI would like to enquire about *Spoken English batches*, *timings* & *admission details*. Thank you!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-full"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <WhatsAppIcon size={17} />
              WhatsApp Inquiry
            </a>
            <a
              href={`tel:${BUSINESS_INFO.primaryPhone}`}
              className="btn btn-outline btn-full"
              tabIndex={mobileMenuOpen ? 0 : -1}
            >
              <PhoneIcon size={17} />
              Call {BUSINESS_INFO.primaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <main>
        <section id="home" className="hero">
          <div className="hero__bg-glow" aria-hidden="true" />
          <div className="hero__grid-pattern" aria-hidden="true" />

          <div className="container hero__inner">
            <div className="hero__content">
              <div className="hero__eyebrow">
                <SparkleIcon size={14} />
                <span>Sangamner&apos;s Premier English &amp; Personality Academy</span>
              </div>

              <p className="hero__marathi-motto marathi-text">
                &ldquo;{BUSINESS_INFO.taglineMarathi}&rdquo;
              </p>

              <h1 className="hero__title">
                Speak English with <span className="text-highlight">Confidence.</span>{' '}
                <span className="serif-accent">Lead Every Room.</span>
              </h1>

              <p className="hero__subtitle">
                Guided by <strong>{BUSINESS_INFO.mentorName}</strong>{' '}
                <span className="marathi-inline marathi-text">
                  ({BUSINESS_INFO.mentorCredentialMarathi})
                </span>
                — master Spoken English, Stage Daring, Group Discussions, Interview Skills &amp;
                MPSC/UPSC Grammar in Sangamner.
              </p>

              <div className="hero__ctas">
                <button
                  type="button"
                  className="btn btn-primary btn-lg btn-shine"
                  onClick={() => setDemoModalOpen(true)}
                >
                  Enquire for Admission
                  <ArrowRightIcon size={18} />
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.primaryPhone}`}
                  className="btn btn-dark-outline btn-lg"
                >
                  <PhoneIcon size={18} />
                  Call {BUSINESS_INFO.primaryPhone}
                </a>
              </div>

              <div className="hero__trust-badges">
                <div className="trust-chip">
                  <GlobeIcon size={16} />
                  <span>International Teaching Experience</span>
                </div>
                <div className="trust-chip">
                  <CheckCircleIcon size={16} />
                  <span>Practical Speaking from Day 1</span>
                </div>
              </div>
            </div>

            {/* Hero Lead Capture Card */}
            <div className="hero__form-wrap">
              <LeadForm
                compact
                selectedCourse={selectedCourse}
                title="Enquire for New Batch"
                subtitle="Get upcoming batch timings, fees & Sangamner class details on WhatsApp."
              />
            </div>
          </div>

          {/* Stats Strip */}
          <div className="container">
            <div className="stats-bar reveal">
              {STATS.map((stat) => (
                <AnimatedStat
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Prof. Awari Sir */}
        <section id="about" className="section section--white">
          <div className="container about-grid">
            <div className="about-visual reveal">
              <div className="mentor-card">
                <div className="mentor-card__badge">Way Towards Success</div>
                <div className="mentor-card__logo-row">
                  <ApexLogo />
                  <div>
                    <span className="mentor-card__brand">Awari&apos;s APEX</span>
                    <span className="mentor-card__sub">Spoken English Academy</span>
                  </div>
                </div>
                <h3 className="mentor-card__name">
                  {BUSINESS_INFO.mentorName}
                  <span className="marathi-text"> ({BUSINESS_INFO.mentorNameMarathi})</span>
                </h3>
                <p className="mentor-card__cred marathi-text">
                  &ldquo;{BUSINESS_INFO.mentorCredentialMarathi}&rdquo;
                </p>
                <ul className="mentor-card__highlights">
                  <li>
                    <CheckCircleIcon size={17} />
                    <span>Vast international experience in English training</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={17} />
                    <span>Specially designed for Marathi-medium learners</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={17} />
                    <span>Personal attention &amp; daily stage practice</span>
                  </li>
                  <li>
                    <CheckCircleIcon size={17} />
                    <span>Dedicated MPSC, UPSC &amp; Interview coaching</span>
                  </li>
                </ul>
                <div className="mentor-card__footer">
                  <MapPinIcon size={16} />
                  <span>{BUSINESS_INFO.region}</span>
                </div>
              </div>
            </div>

            <div className="about-content reveal reveal-delay-1">
              <span className="section-eyebrow">Meet Your Mentor</span>
              <h2 className="section-title">
                World-Class English Training, Right Here in{' '}
                <span className="text-crimson">Sangamner</span>
              </h2>
              <p className="section-lead">
                Most students understand English when reading or listening, yet freeze when it&apos;s
                time to speak. At <strong>Awari&apos;s APEX Spoken English</strong>, we don&apos;t
                trap you in endless textbook rules.
              </p>
              <p className="about-body">
                Leveraging years of international English teaching experience,{' '}
                <strong>Prof. Awari Sir</strong> has crafted a proven, confidence-first system.
                Through our signature <strong>Hot Chair Program</strong>,{' '}
                <strong>Stage Daring</strong>, and real-time <strong>Group Discussions</strong>,
                students overcome hesitation rapidly and start speaking fluent, natural English.
              </p>

              <div className="about-cta-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setDemoModalOpen(true)}
                >
                  Enquire for New Batch
                </button>
                <a href="#courses" className="btn btn-outline">
                  Explore All 12 Programs
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="section section--subtle">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-eyebrow">12 Specialized Modules</span>
              <h2 className="section-title">
                Programs Designed for <span className="text-crimson">Real-World Success</span>
              </h2>
              <p className="section-lead">
                Whether you are a college student, job seeker, entrepreneur, or MPSC/UPSC aspirant,
                we have a structured program tailored to your goals.
              </p>
            </div>

            {/* Interactive Goal Finder */}
            <div className="goal-finder reveal">
              <div className="goal-finder__head">
                <span className="goal-finder__tag">Quick Batch Finder</span>
                <h3>What is your primary goal right now?</h3>
              </div>
              <div className="goal-finder__options">
                {GOAL_MATCHES.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    className={`goal-pill ${activeGoalId === goal.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveGoalId(goal.id);
                      setActiveCategory(goal.category);
                    }}
                  >
                    {goal.prompt}
                  </button>
                ))}
              </div>
              <div className="goal-finder__result">
                <div>
                  <span className="goal-finder__rec-label">Recommended Program:</span>
                  <strong>{activeGoal.recommendedCourse}</strong>
                  <p>{activeGoal.note}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleEnquireCourse(activeGoal.recommendedCourse)}
                >
                  Enquire for This Course
                  <ArrowRightIcon size={16} />
                </button>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="filter-tabs reveal" role="tablist" aria-label="Course Categories">
              {COURSE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`filter-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Course Grid */}
            <div className="courses-grid">
              {filteredCourses.map((course, idx) => (
                <article
                  key={course.id}
                  className={`course-card reveal ${idx % 3 === 1 ? 'reveal-delay-1' : idx % 3 === 2 ? 'reveal-delay-2' : ''}`}
                >
                  <div className="course-card__top">
                    <span className="course-card__index">
                      {String(COURSES.findIndex((c) => c.id === course.id) + 1).padStart(2, '0')}
                    </span>
                    {course.badge && <span className="course-card__badge">{course.badge}</span>}
                  </div>

                  <h3 className="course-card__title">{course.title}</h3>
                  <p className="course-card__marathi marathi-text">{course.marathiTitle}</p>
                  <p className="course-card__desc">{course.description}</p>

                  <div className="course-card__footer">
                    <span className="course-card__outcome">
                      <CheckCircleIcon size={15} />
                      {course.outcome}
                    </span>
                    <button
                      type="button"
                      className="course-card__cta"
                      onClick={() => handleEnquireCourse(course.title)}
                    >
                      Enquire Now <ArrowRightIcon size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Apex Methodology */}
        <section id="method" className="section section--dark">
          <div className="container">
            <div className="section-header section-header--dark reveal">
              <span className="section-eyebrow section-eyebrow--gold">The Apex Method</span>
              <h2 className="section-title text-white">
                How We Transform Shy Learners into Confident Speakers
              </h2>
              <p className="section-lead text-muted-dark">
                A structured 4-stage journey combining international pedagogy with practical local
                mentorship in Sangamner.
              </p>
            </div>

            <div className="journey-grid">
              {JOURNEY_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className={`journey-card reveal ${idx > 0 ? `reveal-delay-${Math.min(idx, 3)}` : ''}`}
                >
                  <span className="journey-card__step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            {/* Sangamner Batch Timings */}
            <div className="batch-strip reveal">
              <div className="batch-strip__head">
                <h3>Flexible Sangamner Batch Timings</h3>
                <p>Tap any batch slot to enquire &amp; reserve your seat</p>
              </div>
              <div className="batch-grid">
                {BATCH_TIMINGS.map((batch) => (
                  <button
                    key={batch.name}
                    type="button"
                    className="batch-card"
                    onClick={() => handleSelectBatch(batch.name)}
                  >
                    <span className="batch-card__name">{batch.name}</span>
                    <strong className="batch-card__time">{batch.time}</strong>
                    <span className="batch-card__ideal">{batch.idealFor}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials & FAQ */}
        <section id="testimonials" className="section section--white">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-eyebrow">Student Stories</span>
              <h2 className="section-title">
                Trusted by Students &amp; Aspirants Across <span className="text-crimson">Sangamner</span>
              </h2>
            </div>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((item, idx) => (
                <blockquote
                  key={item.name}
                  className={`testimonial-card reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}`}
                >
                  <div className="testimonial-card__stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
                  <footer className="testimonial-card__author">
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>

            {/* FAQ Accordion */}
            <div className="faq-wrap reveal">
              <div className="faq-header">
                <h3>Frequently Asked Questions</h3>
                <p>Everything you need to know before joining your first batch.</p>
              </div>
              <div className="faq-list">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      >
                        <span>{faq.question}</span>
                        <span className="faq-plus" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && <div className="faq-answer">{faq.answer}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Lead Generation Section */}
        <section id="contact" className="section section--subtle">
          <div className="container contact-grid">
            <div className="contact-info reveal">
              <span className="section-eyebrow">Admissions Open</span>
              <h2 className="section-title">
                Start Your <span className="text-crimson">Success Journey</span> Today
              </h2>
              <p className="section-lead">
                Visit us in Sangamner or send your inquiry online. Our team responds quickly with
                upcoming batch timings, fee structure, and admission details.
              </p>

              <div className="contact-cards">
                <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="contact-method-card">
                  <div className="contact-method-card__icon">
                    <PhoneIcon size={20} />
                  </div>
                  <div>
                    <span className="contact-method-card__label">Primary Phone / WhatsApp</span>
                    <strong className="contact-method-card__value">{BUSINESS_INFO.primaryPhone}</strong>
                  </div>
                </a>

                <a href={`tel:${BUSINESS_INFO.secondaryPhone}`} className="contact-method-card">
                  <div className="contact-method-card__icon">
                    <PhoneIcon size={20} />
                  </div>
                  <div>
                    <span className="contact-method-card__label">Alternate Contact</span>
                    <strong className="contact-method-card__value">{BUSINESS_INFO.secondaryPhone}</strong>
                  </div>
                </a>

                <div className="contact-method-card">
                  <div className="contact-method-card__icon">
                    <MapPinIcon size={20} />
                  </div>
                  <div>
                    <span className="contact-method-card__label">Center Location</span>
                    <strong className="contact-method-card__value">{BUSINESS_INFO.region}</strong>
                  </div>
                </div>
              </div>

              <div className="contact-marathi-banner marathi-text">
                <strong>प्रा. आवारी सर</strong> — {BUSINESS_INFO.taglineMarathi}
              </div>
            </div>

            <div className="contact-form-col reveal reveal-delay-1">
              <LeadForm
                selectedCourse={selectedCourse}
                title="Request Callback & Batch Details"
                subtitle="Fill in your details below to connect instantly on WhatsApp."
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__accent-bar" aria-hidden="true" />
        <div className="container footer__inner">
          <div className="footer__brand">
            <div className="brand brand--dark">
              <ApexLogo />
              <div className="brand__text">
                <span className="brand__name text-white">
                  Awari&apos;s <span className="brand__apex">APEX</span>
                </span>
                <span className="brand__sub">Way Towards Success</span>
              </div>
            </div>
            <p className="footer__desc">
              Sangamner&apos;s trusted Spoken English, Stage Daring, Hot Chair Program, Personality
              Development &amp; MPSC/UPSC English Grammar Academy led by Prof. Awari Sir.
            </p>
            <div className="footer__motto-pill marathi-text">
              &ldquo;{BUSINESS_INFO.taglineMarathi}&rdquo;
            </div>
          </div>

          <div className="footer__links">
            <h4>Quick Links</h4>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={link.href === '#home' ? scrollToTop : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer__links">
            <h4>Popular Programs</h4>
            <a href="#courses">Professional Spoken English</a>
            <a href="#courses">Hot Chair Program</a>
            <a href="#courses">Stage Daring &amp; Public Speaking</a>
            <a href="#courses">Group Discussion &amp; Interview</a>
            <a href="#courses">MPSC / UPSC English Grammar</a>
          </div>

          <div className="footer__contact">
            <h4>Visit or Call Sangamner Center</h4>
            <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="footer__contact-pill">
              <PhoneIcon size={15} />
              <span>{BUSINESS_INFO.primaryPhone}</span>
            </a>
            <a href={`tel:${BUSINESS_INFO.secondaryPhone}`} className="footer__contact-pill">
              <PhoneIcon size={15} />
              <span>{BUSINESS_INFO.secondaryPhone}</span>
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                "*AWARI'S APEX SPOKEN ENGLISH (SANGAMNER)*\n\nHello *Prof. Awari Sir*,\nI would like to enquire about *class admission* & *batch timings* in Sangamner. Please share details."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__wa-btn"
            >
              <WhatsAppIcon size={16} />
              WhatsApp Inquiry
            </a>
            <p className="footer__meta">
              <MapPinIcon size={15} />
              <span>{BUSINESS_INFO.region}</span>
            </p>
            <p className="footer__timings">Batches: Morning • Afternoon • Evening</p>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="container footer__bottom-inner">
            <span>
              &copy; {CURRENT_YEAR} Awari&apos;s APEX Spoken English, Sangamner. All rights reserved.
            </span>
            <span className="footer__credit">Guided by Prof. Awari Sir</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Desktop & Tablet) */}
      <a
        href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
          "*AWARI'S APEX SPOKEN ENGLISH (SANGAMNER)*\n\nHello *Prof. Awari Sir*,\nI want to enquire about *Awari's APEX Spoken English* batches & *admission* in Sangamner."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={24} />
        <span className="floating-wa__tooltip">Chat on WhatsApp</span>
      </a>

      {/* Mobile Sticky Conversion Bar */}
      <div className="mobile-sticky-bar">
        <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="mobile-sticky-bar__call">
          <PhoneIcon size={17} />
          Call Now
        </a>
        <button
          type="button"
          className="mobile-sticky-bar__demo"
          onClick={() => setDemoModalOpen(true)}
        >
          Enquire Now
        </button>
      </div>

      {/* Admission Inquiry Modal */}
      {demoModalOpen && (
        <div className="modal-backdrop" onClick={() => setDemoModalOpen(false)}>
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Class Admission Inquiry"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setDemoModalOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
            <LeadForm
              key={`${selectedCourse}-${selectedBatch}`}
              isModal
              selectedCourse={selectedCourse}
              selectedBatch={selectedBatch}
              title="Class Admission Inquiry"
              subtitle="Get batch timings, fees & Sangamner class details on WhatsApp."
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
