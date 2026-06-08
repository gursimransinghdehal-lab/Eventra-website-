export const validateLogin = ({ formData, setErrors }) => {
  const { email, password } = formData;
  const errors = {
    emailError: "",
    passwordError: "",
  };

  let isValid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email?.trim() || email === "") {
    errors.emailError = "Email is required!";
    isValid = false;
  } else if (!emailRegex.test(email)) {
    errors.emailError = "Enter a valid email address";
  }
  if (!password?.trim()) {
    errors.passwordError = "Password is required";
    isValid = false;
  }
  setErrors(errors);
  return isValid;
};
