import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../LaptopScreen.css";

export default function LaptopScreen() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [laptopStep, setLaptopStep] = useState(0);
  const [showSerialView, setShowSerialView] = useState(false);
  const [showBarcodeDemo, setShowBarcodeDemo] = useState(false);
  const [barcodePlaced, setBarcodePlaced] = useState(false); // ✅ Track if barcode was successfully placed
  const [checklistImage, setChecklistImage] = useState("/images/checklist.png");
  const [laptopImage, setLaptopImage] = useState("/images/laptop_detail.png"); // ✅ Track laptop image
  const [laptopText, setLaptopText] = useState(
    "The first step in evaluating if we need to inventory an item is to <b> check the Contractor Notes </b> for the item. Click the 'Contractor Notes' button to view and look to see what type of laptops we are looking for."
  );
  const [isDraggingBarcode, setIsDraggingBarcode] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  // Track cursor movement while dragging
  useEffect(() => {
    if (isDraggingBarcode) {
      const handleMouseMove = (e) => {
        setCursorPos({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }
  }, [isDraggingBarcode]);

  // Contractor Notes clicked
  const handleContractorNotesClick = () => {
    setIsModalOpen(true);
    setLaptopText(
      "Now that you have confirmed that we are looking for<strong> all APPLE laptops</strong>, let's find the <b>model and serial number</b> of this specific laptop. Click the laptop to flip it over, as this information is commonly found on the back."
    );
    setChecklistImage("/images/checklist1.png");
  };

  // Laptop clicked (progression steps)
  const handleLaptopClick = () => {
    if (laptopStep === 0) {
      setLaptopStep(1);
      setLaptopText(
        "The model and serial number on a laptop is usually very tiny on the back. <b>Click on the small text to see a bigger view of it.</b>"
      );
    } else if (laptopStep === 1) {
      setShowSerialView(true);
      setLaptopText(
        "It looks like this laptop is an A1398 model and the serial number is C02PX75NG8WN. Since we know to inventory all APPLE laptops, we can proceed with this one by putting on a barcode. <b>Click on the first barcode to continue.</b>"
      );
      setChecklistImage("/images/checklist2.png");
    }
  };

  // Barcode clicked → enable dragging
  const handleBarcodeClick = () => {
    setShowBarcodeDemo(true);
    setIsDraggingBarcode(true);
    setLaptopText(
      "When we place a barcode on a laptop, we want it to be a location that is easy to scan and confirm the model and serial number information. <b>Drag the barcode to the drop zone to place it on the laptop.</b>"
    );
  };

  // When barcode is dropped in the zone
  const handleDropZoneEnter = () => {
    if (isDraggingBarcode) {
      setIsDraggingBarcode(false);
      setBarcodePlaced(true); // ✅ Barcode successfully placed
      setChecklistImage("/images/checklist3.png"); // ✅ Update checklist
      setLaptopText(
        'Barcode has been placed successfully! Now let\'s move onto the inventory stage. Press <a href="#" id="inventory-link" style="color:#007bff;text-decoration:underline;cursor:pointer;">here</a> to continue.'
      );
    }
  };

  const laptopBaseImage =
    laptopStep === 1 && !showSerialView
      ? "/images/laptop_detail_back.png"
      : laptopImage;

  return (
    <div className="laptop-screen">
      <div className="stacked-images">
        <img src={checklistImage} alt="Checklist Graphic" className="checklist-image" />

        <div className="laptop-container">
          <img src={laptopBaseImage} alt="Laptop Detail" className="laptop-detail" />

          {/* STEP 0 → front of laptop */}
          {laptopStep === 0 && (
            <>
              <div className="laptop-front-hover-zone" onClick={handleLaptopClick}></div>
              <img
                src="/images/laptop_detail_glow.png"
                alt="Laptop Glow"
                className="laptop-front-glow"
              />
            </>
          )}

          {/* STEP 1 → back of laptop */}
          {laptopStep === 1 && !showSerialView && (
            <>
              <div className="laptop-back-hover-zone" onClick={handleLaptopClick}></div>
              <img
                src="/images/laptop_detail_back_solo.png"
                alt="Laptop Back Glow"
                className="laptop-back-glow"
              />
            </>
          )}

          {/* Serial view + barcode stage */}
          {showSerialView && !barcodePlaced && (
            <>
              <img
                src="/images/laptop_detail_back_serial_view.png"
                alt="Laptop Serial View"
                className="laptop-serial-view"
              />
              {!showBarcodeDemo && (
                <>
                  <div className="barcode-hover-zone" onClick={handleBarcodeClick}></div>
                  <img
                    src="/images/barcode_glow.png"
                    alt="Barcode Glow"
                    className="barcode-glow"
                  />
                </>
              )}
            </>
          )}

          {/* Dragging stage */}
          {showBarcodeDemo && !barcodePlaced && (
            <>
              {/* Stationary demo image (disappears after placement) */}
              <img
                src="/images/laptop_barcode_demo.png"
                alt="Barcode Demo"
                className="barcode-demo"
              />

              {/* Drop Zone */}
              <div className="drop-zone" onMouseEnter={handleDropZoneEnter}>
               
              </div>

              {/* Floating barcode image that follows cursor */}
              {isDraggingBarcode && (
                <img
                  src="/images/barcode.png"
                  alt="Barcode Following Cursor"
                  className="barcode-floating"
                  style={{
                    top: cursorPos.y - 25 + "px",
                    left: cursorPos.x - 50 + "px",
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Contractor Notes Hotspot */}
      <div className="contractor-notes-hotspot" onClick={handleContractorNotesClick}>
        <img src="/images/contractorNotes.png" alt="Contractor Notes Glow" className="glow-image" />
      </div>

      {/* Text Box */}
      <div className="text-overlay-box" style={{ pointerEvents: 'auto' }}>
        <div
          dangerouslySetInnerHTML={{ __html: laptopText }}
          onClick={e => {
            if (e.target.id === "inventory-link") {
              e.preventDefault();
              navigate("/inventory");
            }
          }}
          style={{ pointerEvents: 'auto' }}
        />
      </div>

      {/* Modal for contractor notes */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <img
              src="/images/contractornotes_Actual.png"
              alt="Contractor Notes"
              className="contractor-notes-image"
            />
            <br />
            <button onClick={() => setIsModalOpen(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Success overlay image */}
      {barcodePlaced && (
        <div className="laptop-success-overlay">
          <img
            src="/images/laptop_awesome_cool_success.png"
            alt="Laptop Success"
            className="laptop-success-image"
          />
        </div>
      )}
    </div>
  );
}
