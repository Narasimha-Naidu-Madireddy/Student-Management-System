import { useState } from "react";
import { useLamp } from "../context/LampContext";

function LampLayout({ children }) {
  const { lampOn, setLampOn } = useLamp();
  const [pulling, setPulling] = useState(false);

  const handlePull = () => {
    setPulling(true);

    setTimeout(() => {
      setLampOn((prev) => !prev);
      setPulling(false);
    }, 250);
  };

  return (
    <div className="layout">

      {/* LEFT PANEL */}
      <div className="left-panel">

        {!lampOn && (
          <div className="terminal">
            Click the rope
          </div>
        )}

        <div className="lamp-wrapper">

          <div className="wire"></div>

          {/* Lamp (No Swing Animation) */}
          <div className={`lamp ${lampOn ? "on" : ""}`}>
            <div className="bulb"></div>
          </div>

          <div
            className={`rope ${pulling ? "pull" : ""}`}
            onClick={handlePull}
          >
            <div className="rope-line"></div>
            <div className="rope-ball"></div>
          </div>

          <div className={`light ${lampOn ? "show flicker" : ""}`}></div>

          {lampOn && <div className="floor-glow"></div>}

        </div>

      </div>

      {/* RIGHT PANEL */}
      <div className={`right-panel ${lampOn ? "visible" : ""}`}>
        {children}
      </div>

    </div>
  );
}

export default LampLayout;