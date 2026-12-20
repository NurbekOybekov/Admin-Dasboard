import React, { useState } from "react";

export default function RegisterModal({ isOpen, onClose, onRegisterSuccess }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const envLogin = (process.env.REACT_APP_ADMIN_LOGIN || "").trim();
    const envPassword = (process.env.REACT_APP_ADMIN_PASSWORD || "").trim();

    if (login.trim() === envLogin && password.trim() === envPassword) {
      localStorage.setItem("isAuth", "true");
      localStorage.setItem("adminUser", JSON.stringify({ login: login.trim() }));
      setLogin("");
      setPassword("");
      setError("");
      onClose();
      if (onRegisterSuccess) {
        onRegisterSuccess();
      }
    } else {
      setError("Login yoki parol noto'g'ri");
    }
  };

  return React.createElement(
    "div",
    {
      className:
        "fixed inset-0 z-50 flex items-center justify-center bg-purple-950/70 backdrop-blur-sm px-4",
      onClick: onClose,
    },
    React.createElement(
      "div",
      {
        className:
          "bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 border border-purple-200",
        onClick: (e) => e.stopPropagation(),
      },
      React.createElement(
        "div",
        { className: "flex items-center justify-between mb-5" },
        React.createElement(
          "h2",
          { className: "text-xl font-bold text-purple-950" },
          "Admin Kirish"
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: onClose,
            className:
              "text-purple-700 hover:text-purple-950 font-bold text-lg px-2 py-1 rounded-lg hover:bg-purple-100 transition",
          },
          "×"
        )
      ),
      error &&
        React.createElement(
          "div",
          {
            className:
              "mb-4 p-2.5 text-sm text-red-700 bg-red-50 rounded-lg border border-red-200",
          },
          error
        ),
      React.createElement(
        "form",
        { onSubmit: handleSubmit, className: "space-y-4" },
        React.createElement(
          "div",
          null,
          React.createElement(
            "label",
            { className: "block text-sm font-medium text-purple-950 mb-1" },
            "Login"
          ),
          React.createElement("input", {
            type: "text",
            value: login,
            onChange: (e) => setLogin(e.target.value),
            required: true,
            placeholder: "admin",
            className:
              "w-full px-3.5 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-600 text-purple-950",
          })
        ),
        React.createElement(
          "div",
          null,
          React.createElement(
            "label",
            { className: "block text-sm font-medium text-purple-950 mb-1" },
            "Parol"
          ),
          React.createElement("input", {
            type: "password",
            value: password,
            onChange: (e) => setPassword(e.target.value),
            required: true,
            placeholder: "••••",
            className:
              "w-full px-3.5 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-600 text-purple-950",
          })
        ),
        React.createElement(
          "div",
          { className: "flex items-center justify-end gap-3 pt-2" },
          React.createElement(
            "button",
            {
              type: "button",
              onClick: onClose,
              className:
                "px-4 py-2 rounded-lg border border-purple-300 text-purple-900 text-sm font-medium hover:bg-purple-50 transition",
            },
            "Bekor qilish"
          ),
          React.createElement(
            "button",
            {
              type: "submit",
              className:
                "px-5 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white text-sm font-semibold shadow-md transition",
            },
            "Kirish"
          )
        )
      )
    )
  );
}
