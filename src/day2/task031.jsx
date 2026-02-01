import React, { useState } from 'react';
const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="app-container">
      <button onClick={toggleModal} className="btn-open">
        Open Modal
      </button>
      {isOpen && (
        <div className="modal-overlay" onClick={toggleModal}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()} side
          >
            <h2>React Modal</h2>
            <p>This popup is managed by React state!</p>
            <button onClick={toggleModal} className="btn-close">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Modal;
