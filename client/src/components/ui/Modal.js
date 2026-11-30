import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Button from './Button';
import './Modal.css';

/* Elements that can get keyboard focus. We use them to keep Tab inside the open window,
so focus does not go to the page behind it. Disabled ones are skipped, like the browser does; */
const FOCUSABLE_ELEMENTS = 'button:not(:disabled), input:not(:disabled), a[href]';

const keepFocusInside = (event, modalElement) => {
  const focusableElements = modalElement.querySelectorAll(FOCUSABLE_ELEMENTS);
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  const activeElement = document.activeElement;

  if (!modalElement.contains(activeElement)) {
    event.preventDefault();
    firstElement.focus();
  } else if (event.shiftKey && activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
};
/* title: the window title. onClose: what to do when the window closes. 
children: the window content between <Modal> and </Modal>; */
const Modal = ({ title, onClose, children }) => {
  const modalRef = useRef(null);
  const openerRef = useRef(document.activeElement);

  useEffect(() => {
    const modalElement = modalRef.current;
    const openerElement = openerRef.current;

    if (!modalElement.contains(document.activeElement)) {
      modalElement.querySelector(FOCUSABLE_ELEMENTS).focus();
    }

    return () => {
      setTimeout(() => {
        if (!document.body.contains(modalElement)) {
          openerElement.focus();
        }
      });
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }

      if (event.key === 'Tab') {
        keepFocusInside(event, modalRef.current);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleOverlayMouseDown = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={handleOverlayMouseDown}
    >
      <motion.div
        ref={modalRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.25 }}
      >
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <Button variant="icon" aria-label="Close" onClick={onClose}>
            <X size={18} />
          </Button>
        </div>

        {children}
      </motion.div>
    </motion.div>,
    document.body,
  );
};

export default Modal;
