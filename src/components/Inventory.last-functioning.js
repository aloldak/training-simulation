import React, { useState } from "react";
import "../Inventory.css";

export default function Inventory() {
  const [modalStep, setModalStep] = useState(0);
  const [showK12, setShowK12] = useState(false);
  const [showHello, setShowHello] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mainImage, setMainImage] = useState("/images/maink12screen.png");
  const modalContent = [
    {
      text: "Let's go over all of the information that we have obtained from our inventory investigation. Reread the information on the left, then press continue.",
      button: "Continue"
    },
    {
      text: "Now that we have all of the necessary information, we can proceed with the inventory process. Click the K-12 app on our phone.",
      button: "Continue"
    },
    {
      text: "Welcome to the K12 Asset Pro app! We want to be in the AUDIT function, so use the scrollbar to find this on the homepage",
      button: "Finish"
    }
  ];

  return (
    <div className="inventory-screen">
      <img src="/images/invent.png" alt="Inventory" className="invent-image" />
      {showK12 && (
        <img
          src={hovered ? "/images/k12_glow.png" : "/images/k12.png"}
          alt="K12 Overlay"
          className="k12-overlay"
          style={{ pointerEvents: 'auto' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => { setShowK12(false); setShowHello(true); setModalStep(2); }}
        />
      )}
      {showHello && (
        <div className="hello-modal" style={{ overflow: 'auto' }}>
          <div className="modal-image-stack" style={{ position: 'relative' }}>
            {mainImage === '/images/baseauditscreen.png' ? (
              <img src={mainImage} alt="Base Audit Screen" className="base-audit-image" />
            ) : (
              <>
                <img src={mainImage} alt="Main 12 Screen" />
                <div
                  className="green-hover-zone"
                  style={{
                    position: 'absolute',
                    top: 350,
                    left: 92,
                    width: '51%',
                    height: 78,
                    background: 'transparent',
                    zIndex: 3,
                    cursor: 'pointer',
                  }}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  onClick={() => setMainImage('/images/baseauditscreen.png')}
                />
                <img
                  src="/images/audit1.png"
                  alt="Audit 1"
                  className={hovered ? "overlay-visible" : "overlay-hidden"}
                  style={{ pointerEvents: 'none' }}
                />
              </>
            )}
          </div>
        </div>
      )}
      <div className="inventory-modal">
        <div className="inventory-modal-content">
          <p>{modalContent[modalStep].text}</p>
          {modalStep < modalContent.length - 1 ? (
            <button
              className="inventory-modal-btn"
              onClick={() => {
                if (modalStep === 0) setShowK12(true);
                setModalStep(modalStep + 1);
              }}
            >
              {modalContent[modalStep].button}
            </button>
          ) : (
            <button className="inventory-modal-btn" onClick={() => { setModalStep(0); setShowK12(false); }}>
              Restart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
