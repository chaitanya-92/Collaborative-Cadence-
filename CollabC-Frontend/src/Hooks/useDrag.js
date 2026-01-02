// src/Hooks/useDrag.js
import { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPosition, setDraggingId, markSelected } from "../Redux/Features/dragSlice";

const useDrag = (containerRef, id, options = {}) => {
  const ref = useRef(null);
  const dispatch = useDispatch();
  const positions = useSelector((state) => state.drag.positions);
  const { onDragEnd } = options; // 🆕 Optional drag-end callback

  useEffect(() => {
    const element = ref.current;
    const container = containerRef.current;
    if (!element || !container) return;

    let offsetX = 0;
    let offsetY = 0;
    let isDragging = false;

    const startDrag = (clientX, clientY) => {
      isDragging = true;
      const containerRect = container.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();

      offsetX = clientX - (elementRect.left - containerRect.left);
      offsetY = clientY - (elementRect.top - containerRect.top);

      dispatch(setDraggingId(id));
      dispatch(markSelected({ id }));
    };

    const moveDrag = (clientX, clientY) => {
      if (!isDragging) return;

      const containerRect = container.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();

      let newX = clientX - containerRect.left - offsetX;
      let newY = clientY - containerRect.top - offsetY;

      // clamp inside container
      newX = Math.max(0, Math.min(newX, containerRect.width - elementRect.width));
      newY = Math.max(0, Math.min(newY, containerRect.height - elementRect.height));

      dispatch(setPosition({ id, x: newX, y: newY }));
    };

    const endDrag = () => {
      if (isDragging && typeof onDragEnd === "function") {
        onDragEnd({ id, element: ref.current });
      }
      isDragging = false;
      dispatch(setDraggingId(null));
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
    };

    const onMouseDown = (e) => {
      e.preventDefault();
      startDrag(e.clientX, e.clientY);
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    };
    const onMouseMove = (e) => moveDrag(e.clientX, e.clientY);
    const onMouseUp = () => endDrag();

    const onTouchStart = (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      startDrag(touch.clientX, touch.clientY);
      document.addEventListener("touchmove", onTouchMove, { passive: false });
      document.addEventListener("touchend", onTouchEnd);
    };
    const onTouchMove = (e) => {
      const touch = e.touches[0];
      moveDrag(touch.clientX, touch.clientY);
    };
    const onTouchEnd = () => endDrag();

    element.addEventListener("mousedown", onMouseDown);
    element.addEventListener("touchstart", onTouchStart, { passive: false });

    return () => {
      element.removeEventListener("mousedown", onMouseDown);
      element.removeEventListener("touchstart", onTouchStart);
    };
  }, [containerRef, positions, id, dispatch, onDragEnd]);

  return { ref, position: positions[id] || { x: 0, y: 0, selected: false } };
};

export default useDrag;
