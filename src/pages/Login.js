import React, { useState } from "react";

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const envLogin = process.env.REACT_APP_ADMIN_LOGIN || "admin";
    const envPassword = process.env.REACT_APP_ADMIN_PASSWORD || "1234";

    if (username === envLogin && password === envPassword) {
      localStorage.setItem("isAuth", "true");
      setError("");
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } else {
      setError("Login yoki parol noto'g'ri");
    }
  };

  return React.createElement(
    "div",
    {
      className:
        "min-h-screen flex items-center justify-center bg-purple-50 px-4",
    },
    React.createElement(
      "form",
      {
        onSubmit: handleSubmit,
        className:
          "bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm border border-purple-200",
      },
      React.createElement(
        "h2",
        { className: "text-2xl font-bold text-center text-purple-950 mb-6" },
        "Admin Kirish"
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
        "div",
        { className: "mb-4" },
        React.createElement(
          "label",
          { className: "block text-sm font-medium text-purple-950 mb-1" },
          "Login"
        ),
        React.createElement("input", {
          type: "text",
          value: username,
          onChange: (e) => setUsername(e.target.value),
          className:
            "w-full px-3.5 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 text-purple-950",
          placeholder: "Login kiriting",
          required: true,
        })
      ),
      React.createElement(
        "div",
        { className: "mb-6" },
        React.createElement(
          "label",
          { className: "block text-sm font-medium text-purple-950 mb-1" },
          "Parol"
        ),
        React.createElement("input", {
          type: "password",
          value: password,
          onChange: (e) => setPassword(e.target.value),
          className:
            "w-full px-3.5 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 text-purple-950",
          placeholder: "Parol kiriting",
          required: true,
        })
      ),
      React.createElement(
        "button",
        {
          type: "submit",
          className:
            "w-full bg-purple-700 hover:bg-purple-600 text-white py-2.5 rounded-lg font-semibold shadow-md transition",
        },
        "Kirish"
      )
    )
  );
}
