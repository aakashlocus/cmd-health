import { useState, useCallback } from 'react';

export const useFormValidation = (initialValues, validationRules) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback((fieldName, value) => {
    const rule = validationRules[fieldName];
    if (!rule) return '';

    // Check if value is empty (handle strings, numbers, dates, null, undefined)
    const isEmpty = value === null || value === undefined || 
                   (typeof value === 'string' && value.trim() === '') ||
                   (typeof value === 'number' && isNaN(value));

    if (rule.required && isEmpty) {
      return rule.requiredMessage || `${fieldName} is required`;
    }

    // Only validate other rules if value is not empty
    if (!isEmpty) {
      if (rule.minLength && typeof value === 'string' && value.length < rule.minLength) {
        return rule.minLengthMessage || `${fieldName} must be at least ${rule.minLength} characters`;
      }

      if (rule.maxLength && typeof value === 'string' && value.length > rule.maxLength) {
        return rule.maxLengthMessage || `${fieldName} must be less than ${rule.maxLength} characters`;
      }

      if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
        return rule.patternMessage || `${fieldName} format is invalid`;
      }

      if (rule.custom && value) {
        return rule.custom(value) || '';
      }
    }

    return '';
  }, [validationRules]);

  const handleChange = useCallback((fieldName, value) => {
    setValues(prev => ({ ...prev, [fieldName]: value }));
    
    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    }
  }, [touched, validateField]);

  const handleBlur = useCallback((fieldName) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    const error = validateField(fieldName, values[fieldName]);
    setErrors(prev => ({ ...prev, [fieldName]: error }));
  }, [values, validateField]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach(fieldName => {
      const error = validateField(fieldName, values[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(Object.keys(validationRules).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {}));

    return isValid;
  }, [values, validationRules, validateField]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  // Calculate if form is valid by checking all required fields
  const isFormValid = useCallback(() => {
    return Object.keys(validationRules).every(fieldName => {
      const rule = validationRules[fieldName];
      const value = values[fieldName];
      
      if (!rule.required) return true;
      
      const isEmpty = value === null || value === undefined || 
                     (typeof value === 'string' && value.trim() === '') ||
                     (typeof value === 'number' && isNaN(value));
      
      return !isEmpty;
    });
  }, [values, validationRules]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm: validateAll,
    reset,
    isValid: isFormValid(),
  };
};
