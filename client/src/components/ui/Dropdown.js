import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';
import './Dropdown.css';

// Dropdown list. Used in AllTasks for the "Show tasks" filter: All tasks, Active, Completed, Overdue;
const Dropdown = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((option) => option.value === value);

  /* Closes the list. useClickOutside calls it on a click outside or Escape.
  useCallback keeps the same function, so useClickOutside does not add its listeners again on every render; */
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(dropdownRef, isOpen, closeDropdown);

  const chooseOption = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };
  // AnimatePresence lets the closing animation finish before React removes the list;
  return (
    <div className="dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="dropdown-button"
        aria-label={`${label}: ${selectedOption.label}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption.label}
        <ChevronDown size={16} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="dropdown-list"
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {options.map((option) => {
              const isSelected = option.value === value;

              return (
                <li key={option.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={
                      isSelected ? 'dropdown-option dropdown-option-selected' : 'dropdown-option'
                    }
                    onClick={() => chooseOption(option.value)}
                  >
                    {option.label}
                    {isSelected && <Check size={16} strokeWidth={3} />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
