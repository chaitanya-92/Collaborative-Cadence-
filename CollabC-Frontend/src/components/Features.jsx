import React, { useRef, useEffect } from "react";
import useDrag from "../Hooks/useDrag";
import { useDispatch, useSelector } from "react-redux";
import {
  setHoveredCard,
  snapCard,
  setActiveFeature,
  setBurst,
  resetBurst,
} from "../Redux/Features/dragSlice";
import "./homepage.css";
import { Trash2, RefreshCcw, Maximize2 } from "lucide-react";

const Features = () => {
  const sectionRef = useRef(null);
  const circleRef = useRef(null);
  const dispatch = useDispatch();
  const { draggingId, hoveredCard, positions, activeFeature } = useSelector(
    (state) => state.drag
  );

  const [hovered, setHovered] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const smallScreen = window.innerWidth <= 768;

  const features = [
    { id: 1, title: "Idea1", description: "Body.. asdf a sdfafd asf" },
    { id: 2, title: "Idea2", description: "Ensure high-quality..." },
    { id: 3, title: "Idea3", description: "Buy, sell, and trade..." },
    { id: 4, title: "Idea4", description: "Manage and track..." },
    { id: 5, title: "Idea5", description: "Powerful tools for moderation..." },
    { id: 6, title: "Idea6", description: "More moderation tools..." },
  ];

  const checkOverlap = (cardEl) => {
    if (!circleRef.current || !cardEl) return false;
    const cardRect = cardEl.getBoundingClientRect();
    const circleRect = circleRef.current.getBoundingClientRect();
    return !(
      cardRect.right < circleRect.left ||
      cardRect.left > circleRect.right ||
      cardRect.bottom < circleRect.top ||
      cardRect.top > circleRect.bottom
    );
  };

  const handleDrop = (featureId, cardRef) => {
    if (!circleRef.current || !cardRef.current) return;
    if (!checkOverlap(cardRef.current)) return;

    const circleRect = circleRef.current.getBoundingClientRect();
    const cardRect = cardRef.current.getBoundingClientRect();
    const centerX = circleRect.left + circleRect.width / 2 - cardRect.width / 2;
    const centerY = circleRect.top + circleRect.height / 2 - cardRect.height / 2;

    dispatch(
      snapCard({
        id: featureId,
        x: centerX - cardRect.left,
        y: centerY - cardRect.top,
      })
    );

    setTimeout(() => {
      dispatch(setBurst({ id: featureId, value: true }));
    }, 600);

    dispatch(setActiveFeature(features.find((f) => f.id === featureId)));
  };

  const sectionStyles = isFullscreen
    ? smallScreen
      ? {
          position: "fixed",
          top: "50%",
          left: "50%",
          width: "100vh",
          height: "100vw",
          transform: "translate(-50%, -50%) rotate(90deg)",
          transformOrigin: "center center",
          zIndex: 9999,
          backgroundColor: "var(--ccnav)",
          overflow: "auto",
          padding: "1rem",
          boxSizing: "border-box",
          transition: "all 0.3s ease-in-out",
        }
      : {
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 9999,
          backgroundColor: "var(--ccnav)",
          overflow: "auto",
          padding: "1rem",
          boxSizing: "border-box",
          transition: "all 0.3s ease-in-out",
        }
    : {};

  return (
    <section id="features" className="features" ref={sectionRef} style={sectionStyles}>
      {/* Hide title on fullscreen */}
      {!isFullscreen && <h2 className="section-title">Key Features</h2>}

   
        <Maximize2
          size={24}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            cursor: "pointer",
            transform: hovered ? "scale(1.2)" : "scale(1)",
            transition: "transform 0.2s",
            zIndex: 10000,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => setIsFullscreen(!isFullscreen)}
        />

      {/* Reset button hidden on fullscreen */}
      {!isFullscreen && (
        <button
          className="reset-btn"
          onClick={() => dispatch(resetBurst())}
          style={{
            margin: "10px auto",
            padding: "6px 12px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            justifyContent: "center",
          }}
        >
          <RefreshCcw size={16} /> Reset Positions
        </button>
      )}

      <div className="feature-cards" style={{ position: "relative", flex: 1 }}>
        {features.map((feature) => {
          const { ref, position } = useDrag(sectionRef, feature.id, isFullscreen && smallScreen);


          useEffect(() => {
            if (ref.current) {
              const over = checkOverlap(ref.current);
              dispatch(setHoveredCard(over ? feature.id : null));
            }
          }, [position, ref, dispatch, feature.id]);

          const snap = positions[feature.id]?.snapped;
          const burst = positions[feature.id]?.burst;

          if (burst && draggingId !== feature.id) return null;

          return (
            <div
              key={feature.id}
              ref={ref}
              className="feature-card"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                transform: `translate(${position.x}px, ${position.y}px)
                            scale(${draggingId === feature.id ? 1.2 : hoveredCard === feature.id ? 0.8 : 1})
                            rotate(${snap ? 360 : 0}deg)`,
                transition: snap ? "transform 0.6s ease-in-out" : "transform 0.2s",
                zIndex: position.selected ? 9999 : 1,
                cursor: "grab",
              }}
              onMouseUp={() => handleDrop(feature.id, ref)}
            >
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          );
        })}
      </div>

      <div ref={circleRef} className="drop-circle">
        <Trash2 size={16} />
      </div>

      {activeFeature && (
        <div className="overlay">
          <div className="overlay-content">
            <h2>{activeFeature.title}</h2>
            <p>{activeFeature.description}</p>
            <button onClick={() => dispatch(setActiveFeature(null))}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Features;
