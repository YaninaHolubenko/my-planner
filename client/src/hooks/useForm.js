import { useState } from 'react';

// initialValues is an object with the starting value of each field, for example { email: '', password: '' };
const useForm = (initialValues) => {
  const [form, setForm] = useState(initialValues);
  // Errors under the fields: { fieldName: 'error text' }. Empty object means no errors;
  const [fieldErrors, setFieldErrors] = useState({});

  // 1. The form calls validateForm(checkLoginForm).
  // 2. checkLoginForm from utils/validation.js returns an errors object.
  // 3. We save it in fieldErrors.
  // 4. The form passes fieldErrors.email to FormInput, which shows it under the field;
  const setFieldValue = (name, value) => {
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setFieldErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
  };

  const handleChange = (event) => {
    setFieldValue(event.target.name, event.target.value);
  };

  const validateForm = (checkForm) => {
    const errors = checkForm(form);
    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const resetForm = () => {
    setForm(initialValues);
    setFieldErrors({});
  };

  return { form, fieldErrors, setFieldValue, handleChange, validateForm, resetForm };
};

export default useForm;
