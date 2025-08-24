import { useState } from "react";

export default function InputGroup({ label, type, placeholder, id }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className={`input-group ${isPassword ? "password-group" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={isPassword && showPassword ? "text" : type}
        placeholder={placeholder}
      />
      {isPassword && (
        <i
          className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} toggle-password`}
          onClick={togglePassword}
          style={{ cursor: "pointer" }}
        ></i>
      )}
    </div>
  );
}
