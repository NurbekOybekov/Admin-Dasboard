import React from "react";

export default function Footer({ onNavigate, onOpenAuthModal }) {
  return React.createElement(
    "footer",
    {
      className:
        "bg-purple-950 text-purple-100 border-t border-purple-800 mt-auto",
    },
    React.createElement(
      "div",
      { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" },
      React.createElement(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-3 gap-8" },
        React.createElement(
          "div",
          null,
          React.createElement(
            "div",
            { className: "flex items-center gap-2.5 mb-3" },
            React.createElement(
              "div",
              {
                className:
                  "w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-fuchsia-500 flex items-center justify-center font-black text-white text-sm shadow-md",
              },
              "P"
            ),
            React.createElement(
              "span",
              { className: "text-xl font-bold text-white tracking-wide" },
              "ProProduct"
            )
          ),
          React.createElement(
            "p",
            { className: "text-sm text-purple-300 leading-relaxed" },
            "Zamonaviy gadjet va aksessuarlar katalogi hamda qulay boshqaruv paneli."
          )
        ),
        React.createElement(
          "div",
          null,
          React.createElement(
            "h3",
            { className: "text-sm font-bold uppercase tracking-wider text-white mb-3" },
            "Bo'limlar"
          ),
          React.createElement(
            "ul",
            { className: "space-y-2 text-sm" },
            React.createElement(
              "li",
              null,
              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => onNavigate("home"),
                  className: "text-purple-200 hover:text-white transition",
                },
                "Asosiy"
              )
            ),
            React.createElement(
              "li",
              null,
              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => onNavigate("products"),
                  className: "text-purple-200 hover:text-white transition",
                },
                "Mahsulotlar"
              )
            ),
            React.createElement(
              "li",
              null,
              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => onNavigate("about"),
                  className: "text-purple-200 hover:text-white transition",
                },
                "Biz haqimizda"
              )
            )
          )
        ),
        React.createElement(
          "div",
          null,
          React.createElement(
            "h3",
            { className: "text-sm font-bold uppercase tracking-wider text-white mb-3" },
            "Boshqaruv"
          ),
          React.createElement(
            "p",
            { className: "text-sm text-purple-300 mb-4" },
            "Mahsulotlarni qo'shish, o'zgartirish yoki o'chirish uchun admin panelga kiring."
          ),
          React.createElement(
            "button",
            {
              type: "button",
              onClick: onOpenAuthModal,
              className:
                "px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white text-sm font-semibold shadow-md transition",
            },
            "Admin Dashboard"
          )
        )
      ),
      React.createElement(
        "div",
        {
          className:
            "mt-10 pt-6 border-t border-purple-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300",
        },
        React.createElement(
          "p",
          null,
          "© 2026 ProProduct. Barcha huquqlar himoyalangan."
        ),
        React.createElement(
          "p",
          null,
          "React + Tailwind CSS"
        )
      )
    )
  );
}