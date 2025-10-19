import { useState } from 'react';
export function AssetDescriptionQuiz() {
  const quiz = useAssetDescriptionQuiz();
  return (
    <form onSubmit={quiz.handleSubmit} style={{ width: '100%' }}>
      {quiz.step === 0 && (
        <>
          <label htmlFor="asset-desc-input" style={{ display: 'block', marginBottom: '8px' }}>
            Type the asset description:
          </label>
          <input
            id="asset-desc-input"
            type="text"
            value={quiz.inputValue}
            onChange={quiz.handleInputChange}
            style={{ width: '80%', padding: '8px', fontSize: '1em', borderRadius: '6px', border: '1px solid #ccc', marginBottom: '8px' }}
            autoFocus
          />
        </>
      )}
      {quiz.step === 1 && (
        <>
          <label htmlFor="model-input" style={{ display: 'block', marginBottom: '8px' }}>
            Type the model number:
          </label>
          <input
            id="model-input"
            type="text"
            value={quiz.modelValue}
            onChange={quiz.handleModelChange}
            style={{ width: '80%', padding: '8px', fontSize: '1em', borderRadius: '6px', border: '1px solid #ccc', marginBottom: '8px' }}
            autoFocus
          />
        </>
      )}
      {/* Hidden submit button for Enter key accessibility */}
      <button type="submit" style={{ display: 'none' }} />
      <div style={{ marginTop: '12px', color: quiz.success ? 'green' : 'red', fontWeight: 'bold' }}>
        {quiz.feedback}
      </div>
    </form>
  );
}


export function useAssetDescriptionQuiz() {
  const [step, setStep] = useState(0); // 0: description, 1: model, 2: serial
  const [inputValue, setInputValue] = useState("");
  const [modelValue, setModelValue] = useState("");
  const [serialValue, setSerialValue] = useState("");
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);

  function handleInputChange(e) {
    setInputValue(e.target.value);
    if (feedback) setFeedback("");
  }
  function handleModelChange(e) {
    setModelValue(e.target.value);
    if (feedback) setFeedback("");
  }
  function handleSerialChange(e) {
    setSerialValue(e.target.value);
    if (feedback) setFeedback("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Quiz step:', step);
    if (step === 0) {
      const answer = inputValue.trim().toLowerCase();
      console.log('Asset Description input:', inputValue, 'Normalized:', answer);
      if (answer === "laptop" || answer === "macbook") {
        setFeedback(`Awesome! You got it. '${inputValue}' is an acceptable name! Now let's try entering the model number.`);
        setSuccess(true);
        setStep(1);
      } else {
        setFeedback("Try a different description. Think about what this item is commonly called broadly. Hint: It is the most obvious name.");
        setInputValue("");
        setSuccess(false);
      }
    } else if (step === 1) {
      const modelAnswer = modelValue.trim().toUpperCase();
      console.log('Model input:', modelValue, 'Normalized:', modelAnswer);
      if (modelAnswer === "A1398") {
        setFeedback("Great job! That is the correct model. Now let's try the serial number. Hint: Check your notes!");
        setSuccess(true);
        setStep(2);
      } else {
        setFeedback("Not quite. Check your notes and try again.");
        setModelValue("");
        setSuccess(false);
      }
    } else if (step === 2) {
      const serialAnswer = serialValue.trim().toUpperCase();
      // Replace with your actual serial number for validation
      if (serialAnswer === "C02PX75NG8WN") {
        setFeedback("Perfect! Serial number matches. Inventory complete! Press the save button at the end of the page to enter it into the system.");
        setSuccess(true);
      } else {
        setFeedback("Serial number not correct. Try again or check your notes.");
        setSerialValue("");
        setSuccess(false);
      }
    }
  }

  return {
    step,
    inputValue,
    setInputValue,
    modelValue,
    setModelValue,
    serialValue,
    setSerialValue,
    feedback,
    success,
    handleInputChange,
    handleModelChange,
    handleSerialChange,
    handleSubmit,
  };
}


// Modular purple zone for input1 screen
export function Input1PurpleZone({ visible, onClick }) {
  if (!visible) return null;
  return (
    <div
      className="input1-zone-purple"
      style={{
        position: 'absolute',
        top: 65,
        left: 22,
        width: 142,
        height: 27,
       
        zIndex: 101,
        cursor: 'pointer',
        outline: 'none',
        userSelect: 'none',
        pointerEvents: 'auto',
      }}
      onMouseDown={e => e.preventDefault()}
      onClick={onClick}
    />
  );
}

export function useModalLogic(initialState = {}) {
  // Modal state: visible, position, size, content, success image, etc.
  const [modalState, setModalState] = useState({
    visible: true,
    position: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
    size: { width: '400px', height: '300px' },
    content: '',
    showSuccess: false,
    ...initialState,
  });

  // Shrink and move modal, optionally show success image
  function shrinkAndMoveModal({ width = '200px', height = '120px', top = '70%', left = '70%', showSuccess = false }) {
    setModalState((prev) => ({
      ...prev,
      size: { width, height },
      position: { top, left, transform: 'translate(-50%, -50%)' },
      showSuccess,
    }));
  }

  // Hide modal
  function hideModal() {
    setModalState((prev) => ({ ...prev, visible: false }));
  }

  // Show modal
  function showModal(content = '') {
    setModalState((prev) => ({ ...prev, visible: true, content }));
  }

  // Set modal content
  function setModalContent(content) {
    setModalState((prev) => ({ ...prev, content }));
  }

  // Reset modal to initial state
  function resetModal() {
    setModalState({
      visible: true,
      position: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
      size: { width: '400px', height: '300px' },
      content: '',
      showSuccess: false,
      ...initialState,
    });
  }

  return {
    modalState,
    shrinkAndMoveModal,
    hideModal,
    showModal,
    setModalContent,
    resetModal,
  };
}
