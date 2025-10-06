import React, { useState, useEffect } from "react";
import useDrag from "../Hooks/useDrag";

const DraggableCard = ({ feature, containerRef, circleRef, onDrop }) => {
  const { ref, position } = useDrag(containerRef);
  const [isOver, setIsOver] = useState(false);

  // detect overlap while dragging
  useEffect(() => {
    if (!circleRef.current || !ref.current) return;

    const cardRect = ref.current.getBoundingClientRect();
    const circleRect = circleRef.current.getBoundingClientRect();

    const isOverlapping = !(
      cardRect.right < circleRect.left ||
      cardRect.left > circleRect.right ||
      cardRect.bottom < circleRect.top ||
      cardRect.top > circleRect.bottom
    );

    setIsOver(isOverlapping);
  }, [position, circleRef]);

  const handleMouseUp = () => {
    if (isOver) {
      onDrop(feature);
    }
  };

  return (
    <div
      ref={ref}
      onMouseUp={handleMouseUp}
      className={`feature-card ${isOver ? "shrink" : ""}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </div>
  );
};

export default DraggableCard;
