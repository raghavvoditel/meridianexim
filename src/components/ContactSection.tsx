import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { submitDemoRequest } from '../services/leadService';
import { MotionReveal } from './MotionReveal';

interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  productOrHsCode?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [productOrHsCode, setProductOrHsCode] = useState('');
  const [interests, setInterests] = useState<string[]>(['Trade data']);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Enter your name.';
    if (!company.trim()) next.company = 'Enter your company name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!phone.trim() || phone.trim().length < 6) {
      next.phone = 'Enter a valid phone or WhatsApp number.';
    }
    if (!productOrHsCode.trim()) {
      next.productOrHsCode = 'Enter a product name or HS code.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitDemoRequest({
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        productOrHsCode: productOrHsCode.trim(),
        interests,
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#0B1F3A] text-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column */}
            <div className="lg:col-span-5 text-left">
              <p className="text-xs font-semibold tracking-wider text-[#F2A93B] mb-3">
                BOOK A DEMO
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-[2.25rem] leading-[1.15] text-white text-balance">
                {siteConfig.contactForm.heading}
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-white/80">
                {siteConfig.contactForm.body}
              </p>

              <div className="mt-8 space-y-3.5 text-sm text-white/90">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F2A93B] shrink-0" aria-hidden="true" />
                  <span>Phone/WhatsApp {siteConfig.contact.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F2A93B] shrink-0" aria-hidden="true" />
                  <span>Email {siteConfig.contact.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#F2A93B] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.location}</span>
                </div>
              </div>
            </div>

            {/* Right column: White form card */}
            <div className="lg:col-span-7">
              <div className="bg-white text-[#13161B] rounded-[12px] border border-[#E3E7EE] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-left">
                    <div className="inline-flex items-center gap-2.5 text-[#15803D] font-display font-bold text-lg">
                      <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                      <span>Demo request received</span>
                    </div>
                    <p className="mt-3 text-[16px] text-[#13161B]">
                      {siteConfig.contactForm.successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setCompany('');
                        setEmail('');
                        setPhone('');
                        setProductOrHsCode('');
                        setMessage('');
                        setErrors({});
                      }}
                      className="mt-6 px-4 py-2 rounded-[8px] border border-[#E3E7EE] text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="demo-name"
                          className="block text-xs font-semibold text-[#13161B] mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full h-11 px-3.5 rounded-[8px] border text-sm text-[#13161B] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                            errors.name ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-company"
                          className="block text-xs font-semibold text-[#13161B] mb-1.5"
                        >
                          Company *
                        </label>
                        <input
                          id="demo-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          aria-invalid={Boolean(errors.company)}
                          className={`w-full h-11 px-3.5 rounded-[8px] border text-sm text-[#13161B] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                            errors.company ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                          }`}
                        />
                        {errors.company && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.company}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="demo-email"
                          className="block text-xs font-semibold text-[#13161B] mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full h-11 px-3.5 rounded-[8px] border text-sm text-[#13161B] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                            errors.email ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="demo-phone"
                          className="block text-xs font-semibold text-[#13161B] mb-1.5"
                        >
                          Phone/WhatsApp *
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full h-11 px-3.5 rounded-[8px] border text-sm text-[#13161B] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                            errors.phone ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-product"
                        className="block text-xs font-semibold text-[#13161B] mb-1.5"
                      >
                        Product or HS code *
                      </label>
                      <input
                        id="demo-product"
                        type="text"
                        value={productOrHsCode}
                        onChange={(e) => setProductOrHsCode(e.target.value)}
                        placeholder="e.g. 3004, basmati rice, steel coil, solar modules"
                        aria-invalid={Boolean(errors.productOrHsCode)}
                        className={`w-full h-11 px-3.5 rounded-[8px] border text-sm text-[#13161B] placeholder:text-[#4A5160]/60 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0] ${
                          errors.productOrHsCode ? 'border-[#B91C1C]' : 'border-[#E3E7EE]'
                        }`}
                      />
                      {errors.productOrHsCode && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.productOrHsCode}</p>
                      )}
                    </div>

                    <fieldset>
                      <legend className="block text-xs font-semibold text-[#13161B] mb-2">
                        Interested in
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {siteConfig.contactForm.interests.map((interest) => {
                          const checked = interests.includes(interest);
                          return (
                            <label
                              key={interest}
                              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] border text-sm cursor-pointer transition-colors ${
                                checked
                                  ? 'border-[#1F6FE0] bg-[#1F6FE0]/[0.04] text-[#0B1F3A] font-medium'
                                  : 'border-[#E3E7EE] bg-[#F7F8FA] text-[#4A5160]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleInterest(interest)}
                                className="w-4 h-4 accent-[#1F6FE0] rounded"
                              />
                              <span>{interest}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="demo-message"
                        className="block text-xs font-semibold text-[#13161B] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="demo-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Target countries, import inputs, or competitors you want to track"
                        className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E3E7EE] text-sm text-[#13161B] placeholder:text-[#4A5160]/60 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FE0]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto px-6 py-3 rounded-[8px] bg-[#1F6FE0] hover:bg-[#195EC0] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FE0]"
                    >
                      {submitting ? 'Submitting...' : siteConfig.contactForm.submitLabel}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
