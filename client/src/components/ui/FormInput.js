import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './FormInput.css';


/* Destructuring: we take label, name, id, type, error and helperText out of props by name.
All other props (value, onChange, placeholder...) 
are packed into a new object inputProps and passed to <input> below; */
const FormInput = ({ label, name, id = name, type = 'text', error, helperText, ...inputProps }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && isPasswordVisible ? 'text' : type;
  const messageId = `${id}-message`;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <div className={isPassword ? 'form-input form-input-password' : 'form-input'}>
        <input
          id={id}
          name={name}
          type={inputType}
          className={error ? 'input-error' : ''}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? messageId : undefined}
          {...inputProps}
        />

        {isPassword && (
          <button
            type="button"
            className="password-toggle"
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p id={messageId} className="field-error">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p id={messageId} className="field-hint">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default FormInput;
