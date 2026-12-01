import React, { useState } from "react";
import { Building2, Compass } from "lucide-react";
import floorplanImg from "../assets/floorplan.png";
import { expoData } from "../data/expoData";
import { useLanguage } from "../i18n/LanguageContext";
import "./ExpoFloorplan.css";

const STAND_HOTSPOTS = [
  { id: 1, style: { left: "17.65%", top: "38.55%", width: "8.45%", height: "2.95%" } },
  { id: 2, style: { left: "27.35%", top: "38.55%", width: "8.48%", height: "2.95%" } },
  { id: 3, style: { left: "37.05%", top: "38.55%", width: "8.45%", height: "2.95%" } },
  { id: 4, style: { left: "46.75%", top: "38.55%", width: "8.48%", height: "2.95%" } },
  { id: 5, style: { left: "56.45%", top: "38.55%", width: "8.45%", height: "2.95%" } },
  { id: 6, style: { left: "71.75%", top: "38.55%", width: "12.75%", height: "2.95%" } },
  { id: 7, style: { left: "86.08%", top: "43.35%", width: "2.05%", height: "9.95%" } },
];

const ExpoFloorplan = ({ currentLang }) => {
  const { language } = useLanguage();
  const activeLang = currentLang || language || "tj";
  const normalizedLang =
    activeLang === "tj" || activeLang === "tg"
      ? "tg"
      : activeLang === "en"
        ? "en"
        : "ru";

  const data = expoData[normalizedLang] || expoData.tg;
  const [selectedStandId, setSelectedStandId] = useState(1);

  const selectedStand =
    data.stands.find((s) => s.id === selectedStandId) || data.stands[0];

  const getStand = (id) => data.stands.find((s) => s.id === id);

  return (
    <section className="section expo-floorplan-section" id="exhibition">
      <div className="landing-section-heading">
        <h2>{data.title}</h2>
        <p>{data.subtitle}</p>
      </div>

      <div className="expo-wrapper">
        {/* Exact Venue Floorplan Image with Interactive Stand Hotspots */}
        <div className="floorplan-card">
          <div className="floorplan-toolbar">
            <span className="floorplan-hint">
              <Compass size={16} />
              <span>{data.hint}</span>
            </span>
          </div>

          <div className="floorplan-image-stage">
            <img
              src={floorplanImg}
              alt={data.title}
              className="floorplan-exact-img"
            />

            {STAND_HOTSPOTS.map((spot) => {
              const stand = getStand(spot.id);
              const isActive = selectedStandId === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  style={spot.style}
                  className={`floorplan-hotspot ${isActive ? "active" : ""}`}
                  onClick={() => setSelectedStandId(spot.id)}
                  title={stand ? `${stand.name} — ${stand.title}` : ""}
                  aria-label={stand ? `${stand.name} — ${stand.title}` : ""}
                >
                  <span className="hotspot-pill">0{spot.id}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stand Selector Tabs + Details Card */}
        <div className="stands-browser">
          <div className="stands-tabs" role="tablist" aria-label={data.title}>
            {data.stands.map((stand) => {
              const isActive = stand.id === selectedStandId;
              return (
                <button
                  key={stand.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`stand-tab-btn ${isActive ? "active" : ""}`}
                  onClick={() => setSelectedStandId(stand.id)}
                >
                  <span className="stand-tab-num">0{stand.id}</span>
                  <span className="stand-tab-title">{stand.title}</span>
                </button>
              );
            })}
          </div>

          <div className="stand-detail-card">
            <div className="stand-detail-preview">
              <img
                src={selectedStand.img}
                alt={`${selectedStand.name} — ${selectedStand.title}`}
              />
            </div>

            <div className="stand-detail-info">
              <span className="stand-detail-badge">
                <Building2 size={15} />
                <span>{selectedStand.name}</span>
              </span>
              <h3>{selectedStand.title}</h3>

              <div className="stand-exhibitors-block">
                <h4>{data.exhibitorsLabel}</h4>
                <ul className="stand-exhibitors-list">
                  {selectedStand.exhibitors.map((org, idx) => (
                    <li key={idx}>{org}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpoFloorplan;
