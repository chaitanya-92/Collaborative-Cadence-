import React, { useState, useEffect } from "react";

export function NInputBox({
  value,
  onChange,
  placeholder = "Enter your name",
  className = "",
  debounceTime = 300,
  onKeyDown,
}) {
  const [localValue, setLocalValue] = useState(value || "");

  useEffect(() => {
    setLocalValue(value || "");
  }, [value]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange && onChange(localValue);
    }, debounceTime);

    return () => clearTimeout(handler);
  }, [localValue, debounceTime, onChange]);

  return (
    <div className={`w-full flex items-center bg-color3 rounded-lg ${className}`}>
      <input
        type="text"
        placeholder={placeholder}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onKeyDown={(e) => onKeyDown && onKeyDown(e)}
        className="w-full p-6 px-8 bg-color3 rounded-lg placeholder:text-cctxt1 focus:outline-none"
      />
    </div>
  );
}
