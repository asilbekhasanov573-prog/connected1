import React, { useState } from "react";

const FloatingInput = () => {
  const [value, setValue] = useState("");
  const [focus, setFocus] = useState(false);

  return (
    <div style={{ position: "relative", marginBottom: "20px" }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder={focus ? "Ism sahrfingizni kiriting" : ""}
        style={{
          width: "93%",  
          padding: "18px 14px",
          border: "1px solid #7D7D7D",
          borderRadius: "6px",
          fontSize: "15px",
          outline: "none",
        }}
      />

      <label
        style={{
          position: "absolute",
          left: "14px",
          top: focus || value ? "-8px" : "50%",
          fontSize: focus || value ? "12px" : "15px",
          background: "#fff",
          padding: "0 4px",
          transform: focus || value ? "none" : "translateY(-50%)",
          color: "black",
          fontWeight: "bold",
          transition: "0.2s",
          marginLeft: "20px",
          pointerEvents: "none",
        }}
      >
        Ism va familiya*
      </label>
    </div>
  );
};

export default FloatingInput;
