import { useEffect } from 'react';
/* Our menus are custom (not <select>), so the browser does not close them.
This hook closes a menu on a click outside it or on Escape; */
const useClickOutside = (elementRef, isOpen, onClose) => {
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!elementRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [elementRef, isOpen, onClose]);
};

export default useClickOutside;
