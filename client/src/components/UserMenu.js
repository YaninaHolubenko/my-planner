import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useClickOutside from '../hooks/useClickOutside';
import './UserMenu.css';

const UserMenu = ({ userEmail, onProfileClick, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(menuRef, isOpen, closeMenu);
  /* Runs a menu item: action is onProfileClick or onLogout. First close the menu and move focus
  to the avatar button, then run the action, so the profile window can return focus there when it closes; */
  const chooseMenuItem = (action) => {
    setIsOpen(false);
    menuButtonRef.current.focus();
    action();
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        ref={menuButtonRef}
        type="button"
        className="user-menu-button"
        aria-label="Open user menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="user-menu-email">{userEmail}</span>
        <span className="avatar" aria-hidden="true">
          {userEmail[0].toUpperCase()}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="user-menu-list"
            role="menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            <p className="user-menu-signed-in">
              Logged in as
              <strong>{userEmail}</strong>
            </p>

            <button
              type="button"
              role="menuitem"
              className="user-menu-item"
              onClick={() => chooseMenuItem(onProfileClick)}
            >
              Profile settings
            </button>

            <button
              type="button"
              role="menuitem"
              className="user-menu-item user-menu-item-danger"
              onClick={() => chooseMenuItem(onLogout)}
            >
              Log out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserMenu;
