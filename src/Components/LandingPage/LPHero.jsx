import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../Styles/LandingPage/LPHero.css';

// import heroBg from '../../images/LandingPage/hero-bg.jpg'; 

// --- ICONS ---
import { IoLocationOutline, IoSearch } from 'react-icons/io5';
import { BsCalendar3 } from 'react-icons/bs';
import { BiCategory } from 'react-icons/bi';
import { MdMyLocation } from 'react-icons/md';
import { FiMap } from 'react-icons/fi';

const LPHero = () => {
  // State for dropdowns
  const [openDropdown, setOpenDropdown] = useState(null); // 'location', 'date', 'category', or null
  
  // State for location text input
  const [locationText, setLocationText] = useState("");

  const searchbarRef = useRef(null);
  const navigate = useNavigate();

  // --- Placeholder Functions ---
  const getLiveLocation = () => {
    console.log("Fetching user's current location...");
    setLocationText("Current Location"); // Update input text as feedback
    setOpenDropdown(null); // Close dropdown
  };

  const openMapSelector = () => {
    console.log("Opening map modal...");
    // Logic to open map and get location
    // e.g., setLocationText("Location from Map");
    setOpenDropdown(null); // Close dropdown
  };

  // --- Navigation Handlers ---
  const handleSearch = () => {
    console.log("Searching for location:", locationText);
    navigate('/search');
  };

  // --- Dropdown Toggle Logic ---
  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(prev => (prev === dropdownName ? null : dropdownName));
  };

  // --- Click Outside to Close Dropdown ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchbarRef.current && !searchbarRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div 
      className="lp-hero-section"
      // style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark overlay for text readability */}
      <div className="lp-hero-overlay"></div>

      {/* Hero Content */}
      <div className="lp-hero-content">
        <h1 className="lp-hero-title">Meelova</h1>
        <p className="lp-hero-tagline">
          Where every Moment Becomes a Memory.
        </p>

        {/* --- NEW: Search Container Wrapper --- */}
        <div className="lp-hero-search-container">
          
          {/* Search Bar Container */}
          <div className="lp-hero-searchbar" ref={searchbarRef}>
            
            {/* 1. Location Input (NOW A TEXT FIELD) */}
            <div 
              className="lp-hero-search-input lp-hero-location-input"
              onClick={() => toggleDropdown('location')}
            >
              <IoLocationOutline className="lp-hero-icon" />
              <input
                type="text"
                className="lp-hero-location-textfield"
                placeholder="Location"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                onClick={(e) => e.stopPropagation()} 
              />
              {openDropdown === 'location' && (
                <div className="lp-hero-dropdown lp-hero-location-dropdown">
                  <button onClick={getLiveLocation} className="lp-hero-dropdown-item">
                    <MdMyLocation /> Use Current Location
                  </button>
                  <button onClick={openMapSelector} className="lp-hero-dropdown-item">
                    <FiMap /> Select on Map
                  </button>
                </div>
              )}
            </div>

            {/* 2. Date & Time Input */}
            <div className="lp-hero-search-input">
              <button 
                onClick={() => toggleDropdown('date')}
                className="lp-hero-search-btn"
              >
                <BsCalendar3 className="lp-hero-icon" />
                <span>Date&Time</span>
              </button>
              {openDropdown === 'date' && (
                <div className="lp-hero-dropdown lp-hero-date-dropdown">
                  <p className="lp-hero-dropdown-title">Select Date & Time</p>
                  <input type="date" className="lp-hero-date-input" />
                  <div className="lp-hero-time-inputs">
                    <label>
                      From: <input type="time" defaultValue="09:00" />
                    </label>
                    <label>
                      To: <input type="time" defaultValue="17:00" />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Categories Input */}
            <div className="lp-hero-search-input">
              <button 
                onClick={() => toggleDropdown('category')}
                className="lp-hero-search-btn"
              >
                <BiCategory className="lp-hero-icon" />
                <span>Top Categories</span>
              </button>
              {openDropdown === 'category' && (
                <div className="lp-hero-dropdown lp-hero-category-dropdown">
                  <Link to="/venue" className="lp-hero-dropdown-item">Venue</Link>
                  <Link to="/catering" className="lp-hero-dropdown-item">Catering</Link>
                  <Link to="/decoration" className="lp-hero-dropdown-item">Decoration</Link>
                </div>
              )}
            </div>
          </div> {/* --- End lp-hero-searchbar --- */}

          {/* 4. Search Button (NEW POSITION) */}
          <button onClick={handleSearch} className="lp-hero-search-submit">
            <IoSearch />
            Search
          </button>

        </div> {/* --- End lp-hero-search-container --- */}
      </div>
    </div>
  );
};

export default LPHero;