import { useEffect, useRef, useState } from "react";

export function getFieldError(input) {
  const value = input.type === "password" ? input.value : input.value.trim();
  if (input.required && !value) return "Completa este campo.";
  if (!value) return "";
  if (input.type === "email" && input.validity.typeMismatch) {
    return "Introduce un correo electrónico válido.";
  }
  if (input.type === "url") {
    if (!URL.canParse(value) || !/^https?:\/\//i.test(value)) {
      return "Introduce un enlace válido que empiece con http:// o https://.";
    }
  }
  if (input.minLength >= 0 && value.length < input.minLength) {
    return `Introduce al menos ${input.minLength} caracteres.`;
  }
  if (input.maxLength >= 0 && value.length > input.maxLength) {
    return `Introduce como máximo ${input.maxLength} caracteres.`;
  }
  return input.validity.valid ? "" : input.validationMessage;
}

export default function useFormValidation() {
  const formRef = useRef(null);
  const [isValid, setIsValid] = useState(false);

  function validate(form) {
    const valid = Array.from(form.elements).every((field) =>
      !(field instanceof HTMLInputElement) || !getFieldError(field)
    );
    setIsValid(valid);
    return valid;
  }

  useEffect(() => {
    validate(formRef.current);
  }, []);

  return { formRef, isValid, validate };
}
