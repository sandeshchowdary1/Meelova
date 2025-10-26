import React, { useState, useMemo } from 'react';
import "../../Styles/VendorLandingPage/VLPbody.css";
import checkCircleImage from "../../Images/VLP/checkCircleImage.png";
import Bolt from "../../Images/VLP/Bolt.png";
import Tachometer from "../../Images/VLP/Tachometer.png";
import ChartLine from "../../Images/VLP/ChartLine.png";
import CommentDots from "../../Images/VLP/CommentDots.png";
import UserPlus from "../../Images/VLP/UserPlus.png";
import Image from "../../Images/VLP/Image.png";
import RupeeSign from "../../Images/VLP/RupeeSign.png";
import ShieldAlt from "../../Images/VLP/ShieldAlt.png";
import CalendarCheck from "../../Images/VLP/CalendarCheck.png";
import MoneyBillAlt from "../../Images/VLP/MoneyBillAlt.png";
import FileInvoiceDollar from "../../Images/VLP/FileInvoiceDollar.png";
import Globe from "../../Images/VLP/Globe.png";
import MapMarkedAlt from "../../Images/VLP/MapMarkedAlt.png";
import ChartArea from "../../Images/VLP/ChartArea.png";



const ICON_COLOR = '#FF7F41';

const CheckCircleIcon = (props) => (
  <img src={checkCircleImage} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const BoltIcon = (props) => (
  <img src={Bolt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const TachometerIcon = (props) => (
  <img src={Tachometer} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ChartLineIcon = (props) => (
  <img src={ChartLine} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const CommentDotsIcon = (props) => (
  <img src={CommentDots} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const UserPlusIcon = (props) => (
  <img src={UserPlus} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ImageIcon = (props) => (
  <img src={Image} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const RupeeSignIcon = (props) => (
  <img src={RupeeSign} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ShieldAltIcon = (props) => (
  <img src={ShieldAlt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const CalendarCheckIcon = (props) => (
  <img src={CalendarCheck} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const MoneyBillAltIcon = (props) => (
  <img src={MoneyBillAlt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const FileInvoiceDollarIcon = (props) => (
  <img src={FileInvoiceDollar} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ChevronDownIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path fill={ICON_COLOR} d="M224 416c-12.8 0-25.6-4.9-35.4-14.6L14.6 224c-19.5-19.5-19.5-51.2 0-70.7s51.2-19.5 70.7 0l138.7 138.7L362.7 153.3c19.5-19.5 51.2-19.5 70.7 0s19.5 51.2 0 70.7L259.4 401.4c-9.8 9.8-22.6 14.6-35.4 14.6z" />
  </svg>
);

const ChevronUpIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
    <path fill={ICON_COLOR} d="M224 96c12.8 0 25.6 4.9 35.4 14.6L433.4 288c19.5 19.5 19.5 51.2 0 70.7s-51.2 19.5-70.7 0L224 226.7 85.3 358.7c-19.5 19.5-51.2 19.5-70.7 0s-19.5-51.2 0-70.7L188.6 110.6c9.8-9.8 22.6-14.6 35.4-14.6z" />
  </svg>
);


 const GlobeIcon = (props) => (
  <img src={Globe} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const MapMarkedAltIcon = (props) => (
  <img src={MapMarkedAlt} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

 const ChartAreaIcon = (props) => (
  <img src={ChartArea} alt="Check Circle" className="vlp-navbar-icon" {...props} />
);

const ChevronLeftIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512">
    <path fill="#9CA3AF" d="M192 448c-8.188 0-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25l160-160c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L77.25 256l137.4 137.4c12.5 12.5 12.5 32.75 0 45.25-6.25 6.25-14.44 9.375-22.69 9.375z" />
  </svg>
);

const ChevronRightIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512">
    <path fill="#9CA3AF" d="M64 448c8.188 0 16.38-3.125 22.62-9.375l160-160c12.5-12.5 12.5-32.75 0-45.25l-160-160c-12.5-12.5-32.75-12.5-45.25 0s-12.5 32.75 0 45.25L178.8 256 41.38 393.4c-12.5 12.5-12.5 32.75 0 45.25 6.25 6.25 14.44 9.375 22.69 9.375z" />
  </svg>
);

const StarIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
    <path fill={ICON_COLOR} d="M381.2 150.3L480 255.9 381.2 361.7c-4.5 4.9-7.2 11.2-7.2 18s2.7 13.1 7.2 18l98.8 105.7c4.5 4.9 7.2 11.2 7.2 18s-2.7 13.1-7.2 18c-4.5 4.9-10.9 7.7-18 7.7s-13.5-2.8-18-7.7L256 361.7 157.2 467.4c-4.5 4.9-10.9 7.7-18 7.7s-13.5-2.8-18-7.7c-4.5-4.9-7.2-11.2-7.2-18s2.7-13.1 7.2-18L288 255.9 189.2 150.3c-4.5-4.9-7.2-11.2-7.2-18s2.7-13.1 7.2-18c4.5-4.9 10.9-7.7 18-7.7s13.5 2.8 18 7.7L256 168.7 354.8 63c4.5-4.9 10.9-7.7 18-7.7s13.5 2.8 18 7.7c4.5 4.9 7.2 11.2 7.2 18s-2.7 13.1-7.2 18z" />
  </svg>
);


// --- Sub-Component: FAQ Item (with Accordion Logic) ---
const VLPFAQItem = ({ question, answer, isOpen, toggleFAQ, index }) => {
  const Icon = isOpen ? ChevronUpIcon : ChevronDownIcon;
  return (
    <div className={`VLP-body-faq-item ${isOpen ? 'open' : ''}`} onClick={() => toggleFAQ(index)}>
      <div className="VLP-body-faq-header">
        <h3 className="VLP-body-faq-question">
          {question}
        </h3>
        <Icon className="VLP-body-faq-icon VLP-body-icon-size-small" />
      </div>
      {isOpen && (
        <div className="VLP-body-faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---
const App = () => {
  // State for FAQ accordion
  const [openFAQIndex, setOpenFAQIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  // Static data for components (kept as is)
  const benefits = useMemo(() => [
    { icon: CheckCircleIcon, title: 'Verified leads', description: 'Get access to genuine, instant verified leads from real clients ready to book.' },
    { icon: BoltIcon, title: 'Instant payments', description: 'Instant payment transfers—no delays, no waiting.' },
    { icon: TachometerIcon, title: 'Smart Dashboard', description: 'All your leads, bookings, and payments in one smart dashboard.' },
    { icon: ChartLineIcon, title: 'Grow your Business', description: 'Grow your business and reach more clients with Meelova.' },
    { icon: CommentDotsIcon, title: 'Client chat', description: 'Direct communication with clients.' },
  ], []);

  const steps = useMemo(() => [
    { icon: UserPlusIcon, title: 'Create Account', description: 'Sign up with your business details and get verified quickly' },
    { icon: ImageIcon, title: 'Add Service Details', description: 'Upload high-quality photos and describe your services' },
    { icon: RupeeSignIcon, title: 'Set Pricing', description: 'Define your competitive rates and availability calendar' },
    { icon: ShieldAltIcon, title: 'Get Verified', description: 'Complete our quick verification process for trust' },
    { icon: CalendarCheckIcon, title: 'Start Receiving', description: 'Get bookings from verified clients immediately' },
  ], []);

  const paymentFeatures = useMemo(() => [
    { icon: BoltIcon, title: 'Instant payouts', description: 'Get paid immediately after service completion with our automated payment system.' },
    { icon: ChartLineIcon, title: 'Earning dashboard', description: 'Track your income, performance metrics, and growth analytics in real-time.' },
    { icon: MoneyBillAltIcon, title: 'Payments made easy', description: 'Smooth, fast and easy payments for all your services.' },
    { icon: FileInvoiceDollarIcon, title: 'Automated Invoicing', description: 'Professional invoices generated automatically with tax compliance.' },
  ], []);

  const testimonials = useMemo(() => [
    {
      name: 'Emily Johnson', role: 'Owner of Gourmet Delights Catering',
      text: 'Joining this platform transformed my catering business. The streamlined booking process and client management tools have made it easier to connect with clients, leading to an increase in bookings. Highly recommended!',
      rating: 5,
      imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=E',
    },
    {
      name: 'Michael Chen', role: 'Freelance Photographer',
      text: 'As a photographer, I struggled to find clients. This platform not only connected me with event planners but also provided valuable insights into my bookings. The support team is phenomenal!',
      rating: 5,
      imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=M',
    },
    {
      name: 'Sofia Patel', role: 'Event Decorator',
      text: 'I\'ve been able to showcase my decoration services to a wider audience. The user-friendly interface and responsive customer service have made all the difference in my business growth.',
      rating: 5,
      imgSrc: 'https://placehold.co/40x40/FF7F41/ffffff?text=S',
    },
  ], []);

  const faqs = useMemo(() => [
    {
      question: 'What are the commission rates?',
      answer: 'We charge a competitive 8-12% commission only on successful bookings. No hidden fees, no monthly charges, and no setup costs. You only pay when you earn.',
    },
    {
      question: 'How do I get started as a vendor?',
      answer: "Simply click 'Register' and follow our 5-step onboarding process. You'll be live and receiving bookings within 24 hours after verification. Our team will guide you through each step.",
    },
    {
      question: 'Can I cancel bookings if needed?',
      answer: 'Yes, we have flexible cancellation policies that protect both vendors and clients. However, frequent cancellations may affect your vendor rating and future bookings.',
    },
    {
      question: 'How quickly do I receive payments?',
      answer: 'Payments are processed within 24-48 hours after service completion and client confirmation. We offer the fastest payout system in the industry.',
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We provide 24/7 support through AI chat, phone, and email. Our dedicated vendor success team helps you optimize your listings and grow your business.',
    },
    {
      question: 'Can I add multiple services under one account?',
      answer: 'Yes, you can list multiple services (like catering + decoration) under a single vendor profile for better reach.',
    },
  ], []);

  return (
    <div className="VLP-body-page">

      {/* ---------------------------------------------------- */}
      {/* 1. Why partner with meelova */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Why partner with Meelova</h2>
        <div className="VLP-body-benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="VLP-body-card VLP-body-benefit-item">
              <div className="VLP-body-icon-wrapper">
                <benefit.icon className="VLP-body-icon-size-large" />
              </div>
              <h3 className="VLP-body-card-title">{benefit.title}</h3>
              <p className="VLP-body-card-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 2. How to Enroll Your service */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">How to Enroll Your Service</h2>
        <p className="VLP-body-subheading">Get started in just 5 simple steps</p>
        <div className="VLP-body-enrollment-steps">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="VLP-body-step">
                <div className="VLP-body-step-icon-container">
                  <step.icon className="VLP-body-icon-size-medium" />
                </div>
                <h4 className="VLP-body-step-title">{step.title}</h4>
                <p className="VLP-body-step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <ChevronRightIcon className="VLP-body-arrow" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. Secure & Transparent Payments */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Secure & Transparent Payments</h2>
        <p className="VLP-body-subheading">Experience hassle-free payments with industry-leading security and transparency</p>
        <div className="VLP-body-payment-features-grid">
          {paymentFeatures.map((feature, index) => (
            <div key={index} className="VLP-body-card1 VLP-body-payment-card">
              <feature.icon className="VLP-body-icon-size-medium VLP-body-feature-icon" />
              <div className="VLP-body-payment-card-content">
                <h4 className="VLP-body-feature-title">{feature.title}</h4>
                <p className="VLP-body-feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="VLP-body-supported-heading">Supported Payment Methods</h3>
        <div className="VLP-body-supported-logos">
          <div className="VLP-body-logo-container">
            <div className="VLP-body-placeholder-logo">Cashfree</div>
          </div>
          <div className="VLP-body-logo-container">
            <div className="VLP-body-placeholder-logo">UPI</div>
          </div>
          <div className="VLP-body-logo-container">
            <div className="VLP-body-placeholder-logo">Cards</div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 4. What Our Vendors Say (Testimonials) */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section VLP-body-section-white">
        <h2 className="VLP-body-heading">What Our Vendors Say</h2>
        <div className="VLP-body-testimonials-container">
          <ChevronLeftIcon className="VLP-body-nav-icon VLP-body-nav-left" />

          <div className="VLP-body-testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="VLP-body-card VLP-body-testimonial-card">
                <div className="VLP-body-vendor-info">
                  <img src={testimonial.imgSrc} alt={testimonial.name} />
                  <div>
                    <h4 className="VLP-body-vendor-name">{testimonial.name}</h4>
                    <p className="VLP-body-vendor-role">{testimonial.role}</p>
                  </div>
                </div>
                <p className="VLP-body-testimonial-text">{testimonial.text}</p>
                <div className="VLP-body-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="VLP-body-icon-size-small VLP-body-star" />
                  ))}
                </div>
              </div>
            ))}
          </div> 

          <ChevronRightIcon className="VLP-body-nav-icon VLP-body-nav-right" />
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 5. Trusted Partners with Meelova */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Trusted Partners with Meelova</h2>
        <div className="VLP-body-partner-logos">
          <h4 className="VLP-body-partner">Pista house</h4>
          <h4 className="VLP-body-partner">Exotica</h4>
          <h4 className="VLP-body-partner">Blue sea</h4>
          <h4 className="VLP-body-partner">ClapNClick</h4>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 6. Frequently Asked Questions (FAQ) */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section VLP-body-section-white">
        <h2 className="VLP-body-heading">Frequently Asked Questions</h2>
        <p className="VLP-body-subheading">Everything you need to know about getting started</p>
        <div className="VLP-body-faq-container VLP-body-card">
          <div className="VLP-body-faq-grid">
            {faqs.map((faq, index) => (
              <VLPFAQItem
                key={index}
                index={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQIndex === index}
                toggleFAQ={toggleFAQ}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 7. Market size */}
      {/* ---------------------------------------------------- */}
      <section className="VLP-body-section">
        <h2 className="VLP-body-heading">Market size</h2>
        <div className="VLP-body-stats-grid">
          <div className="VLP-body-stat">
            <GlobeIcon className="VLP-body-icon-size-xl VLP-body-stat-icon" />
            <h3 className="VLP-body-stat-value">$5.8B+</h3>
            <p className="VLP-body-stat-description">Indian market value</p>
          </div>
          <div className="VLP-body-stat">
            <MapMarkedAltIcon className="VLP-body-icon-size-xl VLP-body-stat-icon" />
            <h3 className="VLP-body-stat-value">1 Lakh+</h3>
            <p className="VLP-body-stat-description">Events happening per day in India</p>
          </div>
          <div className="VLP-body-stat">
            <ChartAreaIcon className="VLP-body-icon-size-xl VLP-body-stat-icon" />
            <h3 className="VLP-body-stat-value">11.2%</h3>
            <p className="VLP-body-stat-description">Projected (2025–2028)</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default App;
