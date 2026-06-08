

export const validateRegister = ({ formData, setErrors }) => {
  const { firstName, email, password, phoneNumber, confirmPassword } = formData;

  const errors = {
    firstNameError: "",
    emailError: "",
    passwordError: "",
    confirmPasswordError: "",
    phoneNumberError: "",
  };

  let isValid = true;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;

  if (!firstName?.trim()) {
    errors.firstNameError = "First name is required";
    isValid = false;
  }

  if (!email?.trim()) {
    errors.emailError = "Email is required!";
    isValid = false;
  } else if (!emailRegex.test(email)) {
    errors.emailError = "Enter a valid email address";
    isValid = false;
  }

  if (!password?.trim()) {
    errors.passwordError = "Password is required";
    isValid = false;
  } else if (password.length < 6) {
    errors.passwordError = "Password must be at least 6 characters";
    isValid = false;
  }

  if (!confirmPassword?.trim()) {
    errors.confirmPasswordError = "Please confirm your password";
    isValid = false;
  } else if (password !== confirmPassword) {
    errors.confirmPasswordError = "Passwords do not match";
    isValid = false;
  }

  if (!phoneNumber?.trim()) {
    errors.phoneNumberError = "Phone number is required";
    isValid = false;
  } else if (!phoneRegex.test(phoneNumber)) {
    errors.phoneNumberError = "Enter a valid 10-digit phone number";
    isValid = false;
  }

  setErrors(errors);
  return isValid;
};