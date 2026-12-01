import React from "react";
import {
  Droplets,
  CloudSun,
  Warehouse,
  Plane,
  Smartphone,
  ShoppingCart,
  MapPin,
  Calendar,
  Users,
  ArrowUpRight,
  Lock,
} from "lucide-react";
import LanguageSelector from "./components/LanguageSelector";
import ExpoFloorplan from "./components/ExpoFloorplan";
import ProgramSection from "./components/ProgramSection";
import VenueMap from "./components/VenueMap";
import { useLanguage } from "./i18n/LanguageContext";
import logoImg from "./assets/logo-500.png";
import moaLogo from "./assets/partners/MoA.png";
import wfpLogo from "./assets/partners/WFP.png";
import koicaLogo from "./assets/partners/KOICA.png";
import EmblemOfTJK from "./assets/partners/EmblemTJK.png";
import CenterForDigital from "./assets/partners/CenterForDigital.png";
import worldBankLogo from "./assets/partners/WORLD_BANK.png";
import adbLogo from "./assets/partners/ADB.webp";
import faoLogo from "./assets/partners/FAO.png";
import iofsLogo from "./assets/partners/IOFS.jpg";
import euGlobalGatewayLogo from "./assets/partners/EU_GlobalGateway.png";
import gizLogo from "./assets/partners/GIZ.jpg";
import caritasLogo from "./assets/partners/CARITAS.png";

import irrigationImg from "./assets/directions/irrigation.png";
import agrometeoImg from "./assets/directions/agrometeo.png";
import greenhouseImg from "./assets/directions/greenhouse.png";
import dronesImg from "./assets/directions/drones.png";
import consultingImg from "./assets/directions/fintech.png";
import marketplaceImg from "./assets/directions/marketplace.png";

import "./LandingPage.css";

const PARTNER_LOGOS = [
  EmblemOfTJK,
  moaLogo,
  CenterForDigital,
  wfpLogo,
  koicaLogo,
  worldBankLogo,
  adbLogo,
  faoLogo,
  iofsLogo,
  euGlobalGatewayLogo,
  gizLogo,
  caritasLogo,
];

const DIRECTION_ITEMS = [
  { key: "smartIrrigation", Icon: Droplets, img: irrigationImg },
  { key: "agrometeo", Icon: CloudSun, img: agrometeoImg },
  { key: "smartGreenhouse", Icon: Warehouse, img: greenhouseImg },
  { key: "drones", Icon: Plane, img: dronesImg },
  { key: "agroconsulting", Icon: Smartphone, img: consultingImg },
  { key: "marketplace", Icon: ShoppingCart, img: marketplaceImg },
];

const LandingPage = () => {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        closeMobileMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="landing-container">
      <nav className="navbar">
        <div
          className="logo-container"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            closeMobileMenu();
          }}
        >
          <img
            src={logoImg}
            alt="Digital AgriExpo Tajikistan-2026"
            className="navbar-logo-img"
          />
          <div className="logo-text">
            Digital AgriExpo
            <span>Tajikistan-2026</span>
          </div>
        </div>

        <ul className="nav-links desktop-only">
          <li>
            <a href="#about">{t.nav.about}</a>
          </li>
          <li>
            <a href="#directions">{t.nav.directions}</a>
          </li>
          <li>
            <a href="#program">{t.nav.program || "Программа"}</a>
          </li>
          <li>
            <a href="#location">{t.nav.location || "Локация"}</a>
          </li>
          <li>
            <a href="#partners">{t.nav.partners}</a>
          </li>
        </ul>

        <div className="nav-actions desktop-only">
          <LanguageSelector />
          <button
            type="button"
            className="btn-nav btn-nav-closed"
            disabled
            aria-disabled="true"
          >
            <Lock size={14} />
            <span>{t.registration.closed.badge}</span>
          </button>
        </div>

        {/* Mobile Header Controls */}
        <div className="mobile-nav-toggle">
          <LanguageSelector />
          <button
            type="button"
            className={`hamburger-btn ${mobileMenuOpen ? "open" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer-menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? "active" : ""}`}
        onClick={closeMobileMenu}
      />
      <div
        id="mobile-drawer-menu"
        className={`mobile-drawer ${mobileMenuOpen ? "active" : ""}`}
      >
        <div className="mobile-drawer-header">
          <div className="logo-text">
            Digital AgriExpo
            <span>Tajikistan-2026</span>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <ul className="mobile-drawer-links">
          <li>
            <a href="#about" onClick={closeMobileMenu}>
              {t.nav.about}
            </a>
          </li>
          <li>
            <a href="#directions" onClick={closeMobileMenu}>
              {t.nav.directions}
            </a>
          </li>
          <li>
            <a href="#program" onClick={closeMobileMenu}>
              {t.nav.program || "Программа"}
            </a>
          </li>
          <li>
            <a href="#location" onClick={closeMobileMenu}>
              {t.nav.location || "Локация"}
            </a>
          </li>
          <li>
            <a href="#partners" onClick={closeMobileMenu}>
              {t.nav.partners}
            </a>
          </li>
        </ul>
        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn-nav btn-drawer-nav btn-nav-closed"
            disabled
            aria-disabled="true"
          >
            <Lock size={14} />
            <span>{t.registration.closed.badge}</span>
          </button>
        </div>
      </div>

      <header className="hero" id="about">
        <div className="hero-logo-container">
          <img
            src={logoImg}
            alt="Digital AgriExpo Logo"
            className="hero-logo-img"
          />
        </div>
        <h1>{t.hero.title}</h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>

        <div className="hero-info-cards">
          <a
            href="#location"
            className="info-card info-card-link"
            title="Макон ва Харита / Посмотреть на карте"
          >
            <MapPin size={18} className="hero-card-icon" />
            <span>{t.hero.location}</span>
            <ArrowUpRight size={16} className="info-card-arrow" aria-hidden="true" />
          </a>
          <a
            href="#program"
            className="info-card info-card-link"
            title="Барномаи Форум / Программа мероприятий"
          >
            <Calendar size={18} className="hero-card-icon" />
            <span>{t.hero.date}</span>
            <ArrowUpRight size={16} className="info-card-arrow" aria-hidden="true" />
          </a>
          <a
            href="#directions"
            className="info-card info-card-link"
            title="Самтҳои асосӣ / Направления выставки"
          >
            <Users size={18} className="hero-card-icon" />
            <span>{t.hero.format}</span>
            <ArrowUpRight size={16} className="info-card-arrow" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="btn-hero btn-hero-closed"
          disabled
          aria-disabled="true"
        >
          <Lock size={18} />
          <span>{t.registration.closed.badge}</span>
        </button>
      </header>

      <section className="section" id="directions">
        <div className="landing-section-heading">
          <h2>{t.directions.title}</h2>
          <p>{t.directions.subtitle}</p>
        </div>

        <div className="directions-panorama-container">
          <div className="directions-panorama-grid">
            {DIRECTION_ITEMS.map((item, idx) => {
              const dirData = t.directions[item.key] || {};
              return (
                <div
                  key={item.key}
                  className={`panorama-card-wrapper wrapper-pos-${idx}`}
                >
                  <div className="panorama-card">
                    <img
                      src={item.img}
                      alt={dirData.title}
                      className="panorama-card-img"
                    />
                    <span className="card-top-tag">AgTech 0{idx + 1}</span>
                    <div className="panorama-card-overlay">
                      <div className="panorama-icon-badge">
                        <item.Icon size={24} strokeWidth={2} />
                      </div>
                      <h3>{dirData.title}</h3>
                      <p>{dirData.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Exhibition Floorplan & Stands Section */}
      <ExpoFloorplan currentLang={language} />

      {/* Program Section */}
      <ProgramSection currentLang={language} />

      {/* Venue & Map Section */}
      <VenueMap currentLang={language} />

      <section className="section registration-section" id="registration">
        <div className="landing-section-heading">
          <h2>{t.registration.title}</h2>
          <p>{t.registration.subtitle}</p>
        </div>

        <div className="registration-closed-card">
          <div className="registration-closed-badge">
            <Lock size={15} />
            <span>{t.registration.closed.badge}</span>
          </div>
          <div className="registration-closed-icon" aria-hidden="true">
            <Lock size={34} strokeWidth={1.8} />
          </div>
          <h3>{t.registration.closed.title}</h3>
          <p>{t.registration.closed.desc}</p>
          <a href="#program" className="registration-closed-program-btn">
            {t.registration.closed.programBtn}
          </a>
        </div>
      </section>

      <section className="section partners-section" id="partners">
        <div className="partners-strip-container">
          <div className="partners-strip-header">
            <h3>{t.partners.title}</h3>
            <span className="partners-strip-subtitle">
              {t.partners.subtitle}
            </span>
          </div>

          <div className="partners-logos-wrapper">
            <div className="partners-logos-strip partners-organizers-row">
              {t.partners.items.slice(0, 3).map((partner, idx) => {
                const isObj = typeof partner === "object" && partner !== null;
                const name = isObj ? partner.name : partner;
                const logo = isObj ? partner.logo : PARTNER_LOGOS[idx] || null;

                return (
                  <div key={idx} className="partner-strip-item partner-organizer-item" title={name}>
                    {logo ? (
                      <img src={logo} alt={name} className="partner-strip-logo" />
                    ) : (
                      <span className="partner-strip-name">{name}</span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="partners-marquee">
              <div className="partners-marquee-track">
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    className="partners-marquee-group"
                    aria-hidden={dupIdx === 1}
                  >
                    {t.partners.items.slice(3).map((partner, idx) => {
                      const realIdx = idx + 3;
                      const isObj = typeof partner === "object" && partner !== null;
                      const name = isObj ? partner.name : partner;
                      const logo = isObj ? partner.logo : PARTNER_LOGOS[realIdx] || null;

                      return (
                        <div
                          key={`${dupIdx}-${realIdx}`}
                          className="partner-strip-item partner-marquee-item"
                          title={name}
                        >
                          {logo ? (
                            <img src={logo} alt={dupIdx === 0 ? name : ""} className="partner-strip-logo" />
                          ) : (
                            <span className="partner-strip-name">{name}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-logo-wrap">
          <img
            src={logoImg}
            alt="Digital AgriExpo Tajikistan-2026"
            className="footer-logo-img"
          />
        </div>
        <div className="footer-content">
          <p>{t.footer.text}</p>
          <p>{t.footer.location}</p>
        </div>
        <div className="footer-bottom">{t.footer.copyright}</div>
      </footer>
    </div>
  );
};

export default LandingPage;
