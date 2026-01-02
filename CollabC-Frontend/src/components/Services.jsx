import React from "react";
import { Music, Mic, Edit3, Headphones, Video, Radio } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Beat Production",
      description: "Professional beat making and music production services",
      icon: <Music size={32} />,
      price: "Starting at $50",
    },
    {
      id: 2,
      title: "Vocal Recording",
      description: "High-quality vocal recording and mixing",
      icon: <Mic size={32} />,
      price: "Starting at $75",
    },
    {
      id: 3,
      title: "Lyric Writing",
      description: "Custom lyrics written for your music",
      icon: <Edit3 size={32} />,
      price: "Starting at $40",
    },
    {
      id: 4,
      title: "Audio Mixing",
      description: "Professional audio mixing and mastering",
      icon: <Headphones size={32} />,
      price: "Starting at $100",
    },
    {
      id: 5,
      title: "Music Video Production",
      description: "Creative music video production services",
      icon: <Video size={32} />,
      price: "Starting at $500",
    },
    {
      id: 6,
      title: "Podcast Production",
      description: "Full podcast production and editing",
      icon: <Radio size={32} />,
      price: "Starting at $150",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "var(--ccnav)",
        color: "var(--textcolor)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 className="section-title" style={{ textAlign: "center" }}>
          Our Services
        </h1>
        <p
          style={{
            textAlign: "center",
            opacity: 0.7,
            marginBottom: "40px",
            fontSize: "1.1rem",
          }}
        >
          Professional music services to bring your vision to life
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                backgroundColor: "var(--color3)",
                borderRadius: "16px",
                padding: "30px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  marginBottom: "20px",
                }}
              >
                {service.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "600",
                  marginBottom: "12px",
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  opacity: 0.7,
                  marginBottom: "16px",
                  lineHeight: "1.6",
                }}
              >
                {service.description}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: "16px",
                  borderTop: "1px solid var(--color2)",
                }}
              >
                <span
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    color: "#667eea",
                  }}
                >
                  {service.price}
                </span>
                <button
                  style={{
                    padding: "10px 20px",
                    borderRadius: "8px",
                    border: "none",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: "500",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;

