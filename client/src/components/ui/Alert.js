import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SERVER_ERROR_MESSAGE } from '../../api';
import './Alert.css';

/* variant: 'error', 'success' or 'info', it sets the colour through the CSS class alert-${variant}.
children: the message text between <Alert> and </Alert>. onClose: if given, shows the close button; */
const Alert = ({ variant = 'error', children, onClose }) => {
  if (children === SERVER_ERROR_MESSAGE) {
    return null;
  }

  return (
    <motion.div
      className={`alert alert-${variant}`}
      role={variant === 'error' ? 'alert' : 'status'}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <span>{children}</span>

      {onClose && (
        <button type="button" className="alert-close" aria-label="Close message" onClick={onClose}>
          <X size={16} />
        </button>
      )}
    </motion.div>
  );
};

export default Alert;
