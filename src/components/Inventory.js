import React, { useState } from "react";
import { useModalLogic, useAssetDescriptionQuiz, Input1PurpleZone } from "./ModalLogic";
import "../Inventory.css";

export default function Inventory() {
  // Quiz logic for Asset Description input
  const quiz = useAssetDescriptionQuiz();
  // Easily adjustable input box sizes and positions for input2.png modal
  const input1Style = {
    width: '129px',
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '0.8em',
    position: 'absolute',
    top: '256px',
    left: '22px',
    height: '14px',
    background: 'transparent',
  };
  const input2Style = {
    width: '129px',
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '0.8em',
    position: 'absolute',
    top: '314px',
    left: '22px',
    height: '14px',
    background: 'transparent',
  };
  const input3Style = {
    width: '129px',
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '0.8em',
    position: 'absolute',
    top: '388px',
    left: '22px',
    height: '14px',
    background: 'transparent',
  };
  // Modal position state for dynamic tweaking
  const [modalTop, setModalTop] = useState('45%');
  const [modalLeft, setModalLeft] = useState('50%');
  // Modal logic hook
  const {
    modalState,
    shrinkAndMoveModal,
    hideModal,
    showModal,
    setModalContent,
    resetModal,
  } = useModalLogic();
  const [modalStep, setModalStep] = useState(0);
  const [showK12, setShowK12] = useState(false);
  const [showCheckmarkPage, setShowCheckmarkPage] = useState(false);
  const [showHello, setShowHello] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mainImage, setMainImage] = useState("/images/maink12screen.png");
  const [zonePurpleVisible, setZonePurpleVisible] = useState(true);
  const [zoneInputVisible, setZoneInputVisible] = useState(true);
  const [zoneVisible, setZoneVisible] = useState(true);
  const [zoneInputPurpleVisible, setZoneInputPurpleVisible] = useState(false);
  const [isDraggingBarcode, setIsDraggingBarcode] = useState(false);
  const [barcodeDropped, setBarcodeDropped] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  
  const modalContent = [
    
    {
      text: "Let's go over all of the information that we have obtained from our inventory investigation. Reread the information on the left, then press continue.",
      button: "Continue"
    },
    {
      text: "Now that we have all of the necessary information, we can proceed with the inventory process. Click the K-12 app on our phone.",
     
    },
    {
      text: "Welcome to the K12 Asset Pro app! We want to be in the AUDIT function, so use the scrollbar to find this on the homepage",
    
    }
  ];

  // Track cursor movement while dragging
  React.useEffect(() => {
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
if (showCheckmarkPage) {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#fff',
    }}>
      <img src="/images/checkmark.png" alt="Checkmark" style={{ width: '128px', height: '128px' }} />
    </div>
  );
}
  return (

    
  <div className="inventory-screen" style={{ position: 'relative' }}>
      <img src="/images/invent.png" alt="Inventory" className="invent-image" style={{ zIndex: 1, position: 'relative' }} />
      {mainImage === '/images/input1.png' && (
        <img
          src="/images/laptop_awesome_cool_success2.png"
          alt="Success Laptop"
          style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '354px',
            height: 'auto',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
      )}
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
            {(mainImage === '/images/baseauditscreen.png' || mainImage === '/images/baseauditscreen1.png' || mainImage === '/images/baseauditscreen2.png' || mainImage === '/images/baseauditscreen3.png' || mainImage === '/images/baseauditscreen4.png' || mainImage === '/images/input1.png' || mainImage === '/images/input2.png') ? (
              <>
                <img src={mainImage} alt="Base Audit Screen" className="base-audit-image" />
                  {/* Show three text-entry boxes only when input2.png is active */}
                  {mainImage === '/images/input2.png' && (
                    <form
                      onSubmit={quiz.handleSubmit}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(255,255,255,0.0)',
                        zIndex: 20,
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Asset Description"
                        style={input1Style}
                        value={quiz.inputValue}
                        onChange={quiz.handleInputChange}
                        autoFocus
                      />
                      <input
                        type="text"
                        placeholder="Model"
                        style={input2Style}
                        value={quiz.modelValue}
                        onChange={quiz.handleModelChange}
                      />
                      <input
                        type="text"
                        placeholder="Serial Number"
                        style={input3Style}
                        value={quiz.serialValue}
                        onChange={quiz.handleSerialChange}
                      />
                        {/* Clickable zone under serial number box */}
                        {mainImage === '/images/input2.png' && (
                          <div
                            style={{
                              position: 'absolute',
                              top: '668px',
                              left: '13px',
                              width: '160px',
                              height: '21px',
                           
                              borderRadius: '8px',
                             
                              cursor: 'pointer',
                              zIndex: 31,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'rgb(255, 255, 255)',
                              fontWeight: 'bold',
                              fontSize: '0.9em',
                            }}
                            onClick={() => {
                              // Add your click logic here
                              setShowCheckmarkPage(true);
                            }}
                          >
                            
                          </div>
                        )}
                      {/* Show save button image after correct serial number is entered, inside modal */}
                      <button type="submit" style={{ display: 'none' }} />
                    </form>
                  )}
                {mainImage === '/images/baseauditscreen4.png' && zoneInputVisible && (
                  <div
                    className="test-zone-input"
                    style={{
                      position: 'absolute',
                      top: 210,
                      left: 107,
                      width: 69,
                      height: 14,
                      background: 'transparent',
                      zIndex: 10,
                      cursor: 'pointer',
                      outline: 'none',
                      userSelect: 'none',
                    }}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      setMainImage('/images/input1.png');
                      setZoneInputVisible(false);
                      setZoneInputPurpleVisible(true);
                    }}
                  />
                )}
                {mainImage === '/images/baseauditscreen.png' && zoneVisible && (
                  <div
                    className="test-zone"
                    style={{
                      position: 'absolute',
                      top: 62,
                      left: 25,
                      width: 146,
                      height: 32,
                      background: 'transparent',
                      zIndex: 10,
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      setMainImage('/images/baseauditscreen1.png');
                      setZoneVisible(false);
                    }}
                  />
                )}
                {mainImage === '/images/baseauditscreen1.png' && (
                  <div
                    className="test-zone-red"
                    style={{
                      position: 'absolute',
                      top:90,
                      left: 25,
                      width: 146,
                      height: 32,
                    
                      zIndex: 10,
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      setMainImage('/images/baseauditscreen2.png');
                    }}
                  />
                )}

                {mainImage === '/images/baseauditscreen2.png' && (
                  <div
                    className="test-zone-red"
                    style={{
                      position: 'absolute',
                      top: 120,
                      left: 25,
                      width: 146,
                      height: 32,
                    
                      zIndex: 10,
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      setMainImage('/images/baseauditscreen3.png');
                    }}
                  />
                )}
                {mainImage === '/images/baseauditscreen3.png' && zonePurpleVisible && (
                  <div
                    className="test-zone-purple"
                    style={{
                      position: 'absolute',
                      top: 140,
                      left: 25,
                      width: 146,
                      height: 32,
                      background: 'transparent',
                      zIndex: 10,
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      setMainImage('/images/baseauditscreen4.png');
                      setZonePurpleVisible(false);
                    }}
                  />
                )}
                {mainImage === '/images/baseauditscreen4.png' && zoneInputVisible && (
                  <div
                    className="test-zone-input"
                    style={{
                      position: 'absolute',
                      top: 210,
                      left: 107,
                      width: 69,
                      height: 14,
                      background: 'transparent',
                      zIndex: 10,
                      cursor: 'pointer',
                      outline: 'none',
                      userSelect: 'none',
                    }}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => {
                      setMainImage('/images/input1.png');
                      setZoneInputVisible(false);
                      setZoneInputPurpleVisible(true);
                    }}
                  />
                )}
                {mainImage === '/images/input1.png' && zoneInputPurpleVisible && !isDraggingBarcode && !barcodeDropped && (
                  <Input1PurpleZone
                    visible={zoneInputPurpleVisible}
                    onClick={() => {
                      setZoneInputPurpleVisible(false);
                      shrinkAndMoveModal({ width: '200px', height: '120px', top: '70%', left: '70%', showSuccess: true });
                      setIsDraggingBarcode(true);
                    }}
                  />
                )}
                {/* Barcode dragging sequence (floating barcode only) */}
                {mainImage === '/images/input1.png' && isDraggingBarcode && !barcodeDropped && (
                  <img
                    src="/images/scanner.png"
                    alt="Barcode Following Cursor"
                    style={{
                      position: 'fixed',
                      width: '200px',
                      height: 'auto',
                      top: cursorPos.y - 25 + 'px',
                      left: cursorPos.x - 50 + 'px',
                      zIndex: 1000,
                      pointerEvents: 'none',
                    }}
                  />
                )}
      {/* Barcode drop zone centered on screen, not inside modal */}
      {mainImage === '/images/input1.png' && isDraggingBarcode && !barcodeDropped && (
        <div
          className="drop-zone"
          style={{
            position: 'fixed',
            top: '35.5%',
            left: '51%',
            transform: 'translate(-50%, -50%)',
            width: '65px',
            height: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1001,
          
          
          }}
          onMouseEnter={() => {
            setIsDraggingBarcode(false);
            setBarcodeDropped(true);
            setMainImage('/images/input2.png');
          }}
  >
  </div>
      )}
              </>
            ) : (
              <img src={mainImage} alt="Main 12 Screen" />
            )}
            {mainImage === '/images/maink12screen.png' && (
              <>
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
                  tabIndex={-1}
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
      <div
        className="inventory-modal"
        style={mainImage === '/images/input1.png' ? {
          position: 'absolute',
          top: modalTop,
          left: modalLeft,
          transform: 'translate(-47%, 85%)',
          zIndex: 100,
        } : {}}
      >
        <div
          className="inventory-modal-content"
          style={mainImage === '/images/input1.png' ? {
            background: '#fff',
            borderRadius: '16px',
            padding: '8px',
            width: '316px',
            height: '120px',
            minWidth: 0,
            maxWidth: 'none',
            opacity: 0.9,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          } : {}}
        >
          <p>
            {mainImage === '/images/baseauditscreen.png' && 'We should now select the right elementary school. Click on site to choose based on the information to the left.'}
            {mainImage === '/images/baseauditscreen1.png' && 'We are moving right along! Let us enter in the location. Click site to choose the correct elementary school.'}
            {mainImage === '/images/baseauditscreen2.png' && "Amazing! Now Let's select the room (location) that we found this asset in."}
            {mainImage === '/images/baseauditscreen3.png' && "Select the correct room!"}
            {mainImage === '/images/baseauditscreen4.png' && "Great job! Now we can inventory this laptop to the specific room. Now, since we added a new barcode to the bottom, we need to add the asset new to the inventory. Click the 'Add New Asset' button."}
            {mainImage === '/images/input1.png' && isDraggingBarcode && !barcodeDropped && "Use the scanner to scan the barcode on the bottom of the laptop!"}
            {mainImage === '/images/input1.png' && barcodeDropped && "Success! Now the barcode is in the system, connected to this item. The site and specific location are filled in already, so let's move on to add a description. Type it in Asset Description."}
            {mainImage === '/images/input2.png' && (
              quiz.step === 0 && !quiz.inputValue && !quiz.feedback
                ? "Success! Now the barcode is in the system, connected to this item. The site and specific location are filled in already, so let's move on to add a description. Type it in Asset Description."
                : quiz.feedback
            )}
            {/* Show save button image after correct serial number is entered */}
            {/* Removed save button outside modal. It now only appears inside the modal with the entry boxes. */}
            {mainImage === '/images/input1.png' && !isDraggingBarcode && !barcodeDropped && "This is the screen that we add a new item in to. Let's start by scanning the barcode, also know as an asset tag. Click on the asset tag box."}
            {/* Only show modalContent[modalStep].text if none of the above conditions matched */}
            {(mainImage !== '/images/baseauditscreen.png' && mainImage !== '/images/baseauditscreen1.png' && mainImage !== '/images/baseauditscreen2.png' && mainImage !== '/images/baseauditscreen3.png' && mainImage !== '/images/baseauditscreen4.png' && mainImage !== '/images/input1.png' && mainImage !== '/images/input2.png') && modalContent[modalStep].text}
          </p>
          {(modalStep < modalContent.length - 1 && mainImage !== '/images/baseauditscreen.png' && modalStep !== 1 && modalStep !== 2) ? (
            <button
              className="inventory-modal-btn"
              onClick={() => {
                if (modalStep === 0) setShowK12(true);
                setModalStep(modalStep + 1);
              }}
            >
              {modalContent[modalStep].button}
            </button>
          ) : null}
        </div>
      </div>
      
    </div>
  );
}
