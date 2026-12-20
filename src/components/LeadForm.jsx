import React, { useState } from 'react';
import { BUSINESS_INFO, COURSES } from '../data/courses';
import { CheckCircleIcon, WhatsAppIcon } from './Icons';

export function LeadForm({
  selectedCourse = '',
  selectedBatch = '',
  compact = false,
  isModal = false,
  title = 'Class Admission Inquiry',
  subtitle = 'Get batch timings, fees & career guidance directly on WhatsApp.',
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: selectedCourse || COURSES[0].title,
    batch: selectedBatch || 'Morning Batch',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === 'name') {
      // Allow only letters (English/Marathi), spaces, and dots (no digits or symbols)
      nextValue = value.replace(/[^\p{L}\s.]/gu, '').replace(/^\s+/, '');
    } else if (name === 'phone') {
      // Allow only digits (and optional leading '+')
      nextValue = value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
      if (nextValue.startsWith('+')) {
        nextValue = nextValue.slice(0, 13);
      } else if (nextValue.startsWith('0')) {
        nextValue = nextValue.slice(0, 11);
      } else {
        nextValue = nextValue.slice(0, 10);
      }
    }

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `*AWARI'S APEX SPOKEN ENGLISH (SANGAMNER)*`,
      ``,
      `Hello *Prof. Awari Sir*,`,
      `I would like to enquire for *Class Admission & Batch Details*.`,
      ``,
      `*Candidate Details:*`,
      `• *Name:* ${formData.name.trim()}`,
      `• *Mobile:* ${formData.phone.trim()}`,
      `• *Course:* ${formData.course}`,
      `• *Preferred Batch:* ${formData.batch}`,
      formData.message.trim() ? `• *Note:* ${formData.message.trim()}` : null,
      ``,
      `Please share the *new batch timings*, *fees* & *Sangamner class address*. Thank you!`,
    ].filter((line) => line !== null);

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    const normalized10 =
      cleanedPhone.length === 12 && cleanedPhone.startsWith('91')
        ? cleanedPhone.slice(2)
        : cleanedPhone.length === 11 && cleanedPhone.startsWith('0')
          ? cleanedPhone.slice(1)
          : cleanedPhone;
    const isValidPhone = /^[6-9]\d{9}$/.test(normalized10);

    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (letters only).';
    }
    if (!isValidPhone) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalidField = nextErrors.name
        ? e.currentTarget.querySelector('input[name="name"]')
        : e.currentTarget.querySelector('input[name="phone"]');
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    const whatsappUrl = buildWhatsAppUrl();
    setSubmitted(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (onSuccess) {
      onSuccess(formData);
    }
  };

  if (submitted) {
    return (
      <div className={`lead-card ${compact ? 'lead-card--compact' : ''}`}>
        <div className="lead-success">
          <div className="lead-success__icon">
            <CheckCircleIcon size={34} />
          </div>
          <h3>Inquiry Ready on WhatsApp!</h3>
          <p>
            Thank you, <strong>{formData.name}</strong>. Your inquiry for{' '}
            <strong>{formData.course}</strong> has been prepared. If WhatsApp did not open automatically, tap below:
          </p>
          <div className="lead-success__actions">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-full"
            >
              <WhatsAppIcon size={18} />
              Send Inquiry on WhatsApp
            </a>
            <button
              type="button"
              className="btn btn-outline btn-full"
              onClick={() => {
                setSubmitted(false);
                setErrors({});
                setFormData({
                  name: '',
                  phone: '',
                  course: selectedCourse || COURSES[0].title,
                  batch: selectedBatch || 'Morning Batch',
                  message: '',
                });
              }}
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`lead-card ${compact ? 'lead-card--compact' : ''} ${isModal ? 'lead-card--modal' : ''}`}>
      <div className="lead-card__header">
        <span className="lead-card__pill">Admission Open • Limited 20 Seats/Batch</span>
        <h3>{title}</h3>
        <p>{subtitle}</p>
        {isModal && (
          <div className="modal-perks">
            <span>✓ Personal Level Guidance</span>
            <span>✓ Flexible Batch Timings</span>
            <span>✓ Direct Sir Counseling</span>
          </div>
        )}
      </div>

      <form className="lead-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor={compact ? 'hero-name' : isModal ? 'modal-name' : 'contact-name'}>
            Full Name *
          </label>
          <input
            id={compact ? 'hero-name' : isModal ? 'modal-name' : 'contact-name'}
            type="text"
            name="name"
            placeholder="e.g. Rahul Patil"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'is-invalid' : ''}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name && (
            <span className="field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor={compact ? 'hero-phone' : isModal ? 'modal-phone' : 'contact-phone'}>
            Mobile / WhatsApp Number *
          </label>
          <input
            id={compact ? 'hero-phone' : isModal ? 'modal-phone' : 'contact-phone'}
            type="tel"
            inputMode="numeric"
            name="phone"
            placeholder="10-digit mobile number"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'is-invalid' : ''}
            aria-invalid={Boolean(errors.phone)}
            maxLength={13}
            required
          />
          {errors.phone && (
            <span className="field-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor={compact ? 'hero-course' : isModal ? 'modal-course' : 'contact-course'}>
              Interested Program
            </label>
            <select
              id={compact ? 'hero-course' : isModal ? 'modal-course' : 'contact-course'}
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              {COURSES.map((course) => (
                <option key={course.id} value={course.title}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor={compact ? 'hero-batch' : isModal ? 'modal-batch' : 'contact-batch'}>
              Preferred Batch
            </label>
            <select
              id={compact ? 'hero-batch' : isModal ? 'modal-batch' : 'contact-batch'}
              name="batch"
              value={formData.batch}
              onChange={handleChange}
            >
              <option value="Morning Batch">Morning Batch</option>
              <option value="Afternoon Batch">Afternoon Batch</option>
              <option value="Evening Batch">Evening Batch</option>
              <option value="Weekend / Special Batch">Weekend / Special</option>
            </select>
          </div>
        </div>

        {!compact && !isModal && (
          <div className="form-group">
            <label htmlFor="contact-message">Your Goal / Question (Optional)</label>
            <textarea
              id="contact-message"
              name="message"
              rows="3"
              placeholder="e.g. Preparing for job interviews or MPSC English..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary btn-full btn-lg">
          <WhatsAppIcon size={18} />
          Send Class Inquiry on WhatsApp
        </button>

        <p className="form-trust-note">
          Instant WhatsApp connect • Sangamner Offline &amp; Personal Coaching
        </p>
      </form>
    </div>
  );
}
