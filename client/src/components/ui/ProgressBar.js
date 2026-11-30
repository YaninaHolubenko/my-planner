import { motion } from 'framer-motion';
import './ProgressBar.css';

const ProgressBar = ({ value, label = 'Task progress' }) => (
  <div className="progress">
    <div
      className="progress-track"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <motion.div
        className="progress-fill"
        initial={false}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.4 }}
      />
    </div>

    <span className="progress-value">{value}%</span>
  </div>
);

export default ProgressBar;
