import './Button.css';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  isLoading = false,
  loadingText = 'Please wait…',
  disabled = false,
  type = 'button',
  className = '',
  ...otherProps
}) => {
  const classNames = ['button', `button-${variant}`, `button-${size}`];

  if (fullWidth) {
    classNames.push('button-full-width');
  }

  if (className) {
    classNames.push(className);
  }

  return (
    <button
      type={type}
      className={classNames.join(' ')}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...otherProps}
    >
      {isLoading && <span className="button-spinner" aria-hidden="true" />}
      {isLoading ? loadingText : children}
    </button>
  );
};

export default Button;
