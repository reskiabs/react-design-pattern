import React, { useState } from "react";

const LoginForm = ({ children, onSubmit }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const childrenWithProps = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, { formData, handleChange });
    }

    return child;
  });

  return <form onSubmit={handleSubmit}>{childrenWithProps}</form>;
};

const Input = ({ label, name, formData, handleChange }) => {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={name === "password" ? "password" : "text"}
        value={formData[name] || ""}
        onChange={(e) => handleChange(name, e.target.value)}
      />
    </div>
  );
};

const SubmitButton = ({ children }) => {
  return (
    <div className="form-group">
      <button type="submit">{children}</button>
    </div>
  );
};

LoginForm.Input = Input;
LoginForm.SubmitButton = SubmitButton;

export default LoginForm;
