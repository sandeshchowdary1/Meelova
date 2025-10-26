import React from 'react';
import { Link } from 'react-router-dom';
import '../../Styles/LandingPage/LPCategories.css'; // We will create this CSS file next
import { BsHeart } from 'react-icons/bs'; // Import the heart icon
// === Image Imports ===
import planbyevent_birthdayparty from '../../Images/LandingPage/planbyevent_birthdayparty.png';
import planbyevent_housewarming from '../../Images/LandingPage/planbyevent_housewarming.png';
import planbyevent_reception from '../../Images/LandingPage/planbyevent_reception.png';
import planbyevent_wedding from '../../Images/LandingPage/planbyevent_wedding.png';

import topcategory_catering from '../../Images/LandingPage/topcategory_catering.png';
import topcategory_decoration from '../../Images/LandingPage/topcategory_decoration.png';
import topcategory_makeup from '../../Images/LandingPage/topcategory_makeup.png';
import topcategory_photography from '../../Images/LandingPage/topcategory_photography.png';
import topcategory_venue from '../../Images/LandingPage/topcategory_venue.png';

import featuredvendors_nagparadise from '../../Images/LandingPage/featuredvendors_nagparadise.png';
import featuredvendors_nngardens from '../../Images/LandingPage/featuredvendors_nngardens.png';
import featuredvendors_ranidecors from '../../Images/LandingPage/featuredvendors_ranidecors.jpg';
import featuredvendors_svnfunctionhall from '../../Images/LandingPage/featuredvendors_svnfunctionhall.jpg';


// --- Top Category Data ---
const categories = [
  {
    name: 'Venue',
    path: '/venues',
    image: topcategory_venue
  },
  {
    name: 'Catering',
    path: '/catering',
    image: topcategory_catering
  },
  {
    name: 'Decoration',
    path: '/decoration',
    image: topcategory_decoration
  },
  {
    name: 'Photography',
    path: '/photography',
    image: topcategory_photography
  },
  {
    name: 'Make up & Artist',
    path: '/makeup-artists',
    image: topcategory_makeup
  },
  {
    name: 'Music & DJs',
    path: '/music-djs',
    image: topcategory_decoration // (🔸Placeholder, you can replace with a music image if added later)
  }
];


// --- Plan by Event Data ---
const events = [
  {
    name: 'Wedding',
    path: '/events/wedding',
    image: planbyevent_wedding
  },
  {
    name: 'Birthday Party',
    path: '/events/birthday',
    image: planbyevent_birthdayparty
  },
  {
    name: 'Reception',
    path: '/events/reception',
    image: planbyevent_reception
  },
  {
    name: 'House Warming',
    path: '/events/house-warming',
    image: planbyevent_housewarming
  }
];


// --- Featured Vendors Data ---
const vendors = [
  {
    name: 'NAG PARADISE',
    details: 'DEST. WEDDING',
    path: '/vendors/nag-paradise',
    image: featuredvendors_nagparadise
  },
  {
    name: 'NN GARDENS',
    details: 'CONVENTION HALL',
    path: '/vendors/nn-gardens',
    image: featuredvendors_nngardens
  },
  {
    name: 'SVN FUNCTION HALL',
    details: 'MINI AC / NON AC',
    path: '/vendors/svn-hall',
    image: featuredvendors_svnfunctionhall
  },
  {
    name: 'RANI DECORS',
    details: 'DECORATIONS',
    path: '/vendors/rani-decors',
    image: featuredvendors_ranidecors
  }
];

export { categories, events, vendors };


const LPCategories = () => {
  // A helper function to handle liking a vendor (placeholder)
  const handleLikeClick = (e, vendorName) => {
    e.preventDefault(); // Prevents the link navigation
    e.stopPropagation(); // Stops event from bubbling up to the Link
    console.log(`Liked ${vendorName}`);
    // Add like logic here (e.g., update state, API call)
  };

  return (
    // We can wrap all sections in a fragment or a single div
    <>
      {/* --- TOP CATEGORIES SECTION --- */}
      <section className="lp-categories-section">
        <h2 className="lp-categories-title">TOP CATEGORIES</h2>
        <div className="lp-categories-container lp-categories-grid-mobile">
          {categories.map((category) => (
            <Link to={category.path} key={category.name} className="lp-categories-card">
              <img 
                src={category.image} 
                alt={category.name} 
                className="lp-categories-image" 
              />
              <div className="lp-categories-button">{category.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- PLAN BY EVENT SECTION --- */}
      <section className="lp-categories-section">
        <h2 className="lp-categories-title">PLAN BY EVENT</h2>
        {/* --- MODIFIED THIS LINE --- */}
        <div className="lp-categories-container lp-categories-grid-mobile-2x2">
          {events.map((event) => (
            <Link to={event.path} key={event.name} className="lp-categories-card">
              <img 
                src={event.image} 
                alt={event.name} 
                className="lp-categories-image" 
              />
              <div className="lp-categories-button">{event.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- FEATURED VENDORS SECTION --- */}
      <section className="lp-categories-section">
        <h2 className="lp-categories-title">FEATURED VENDORS</h2>
        {/* --- MODIFIED THIS LINE --- */}
        <div className="lp-categories-vendor-container lp-categories-grid-mobile-2x2">
          {vendors.map((vendor) => (
            <Link to={vendor.path} key={vendor.name} className="lp-categories-vendor-card">
              <div className="lp-categories-vendor-image-wrapper">
                <img 
                  src={vendor.image} 
                  alt={vendor.name} 
                  className="lp-categories-vendor-image" 
                />
              </div>
              <div className="lp-categories-vendor-content">
                <div className="lp-categories-vendor-info">
                  <span className="lp-categories-vendor-name">{vendor.name}</span>
                  <span className="lp-categories-vendor-details">{vendor.details}</span>
                </div>
                <button 
                  className="lp-categories-vendor-like-btn"
                  onClick={(e) => handleLikeClick(e, vendor.name)}
                >
                  <BsHeart />
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default LPCategories;

