import './OptionButtons.css';

// A row of buttons where the user picks one option: Priority in TaskModal and Sort by in AllTasks;
const OptionButtons = ({ label, options, selectedValue, onChange }) => (
  <div className="option-buttons" role="group" aria-label={label}>
    <span className="option-buttons-label">{label}</span>

    <div className="option-buttons-list">
      {options.map((option) => {
        const isSelected = option.value === selectedValue;

        return (
          <button
            key={option.value}
            type="button"
            className={isSelected ? 'option-button option-button-selected' : 'option-button'}
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
          >
            {option.dot && (
              <span className={`option-button-dot option-button-dot-${option.dot}`} aria-hidden="true" />
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  </div>
);

export default OptionButtons;
