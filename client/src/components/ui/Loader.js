import './Loader.css';

const Loader = ({ text = 'Loading…' }) => (
  <div className="loader" role="status">
    <span className="loader-spinner" />
    <span className="loader-text">{text}</span>
  </div>
);

export default Loader;
