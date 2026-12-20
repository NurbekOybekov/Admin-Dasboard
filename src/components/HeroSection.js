import React from "react";

export default function HeroSection({ onExplore }) {
  return React.createElement(
    "section",
    {
      className:
        "bg-gradient-to-br from-purple-950 via-purple-900 to-fuchsia-900 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-purple-800",
    },
    React.createElement(
      "div",
      {
        className:
          "max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10",
      },
      React.createElement(
        "div",
        { className: "max-w-2xl text-center lg:text-left" },
        React.createElement(
          "span",
          {
            className:
              "inline-block text-xs font-semibold px-3.5 py-1 rounded-full bg-purple-800/80 text-purple-100 border border-purple-500/30 mb-4",
          },
          "Yangi avlod gadjetlari"
        ),
        React.createElement(
          "h1",
          {
            className:
              "text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight",
          },
          "Kundalik ish va dam olish uchun ",
          React.createElement(
            "span",
            { className: "text-fuchsia-300" },
            "zamonaviy"
          ),
          " mahsulotlar"
        ),
        React.createElement(
          "p",
          {
            className:
              "text-purple-200 text-sm sm:text-base mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0",
          },
          "Katalogdagi mahsulotlarni ko'ring, batafsil rasmi va tavsifi bilan tanishing yoki admin panel orqali ro'yxatni o'zingiz boshqaring."
        ),
        React.createElement(
          "div",
          {
            className:
              "mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4",
          },
          React.createElement(
            "button",
            {
              type: "button",
              onClick: onExplore,
              className:
                "px-6 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-semibold shadow-lg transition active:scale-95",
            },
            "Mahsulotlarni ko'rish"
          )
        )
      ),
      React.createElement(
        "div",
        {
          className:
            "w-full max-w-sm bg-white/10 backdrop-blur-md border border-purple-400/25 rounded-2xl p-6 shadow-2xl",
        },
        React.createElement(
          "p",
          { className: "text-xs uppercase tracking-wider text-purple-200 mb-3" },
          "Asosiy imkoniyatlar"
        ),
        React.createElement(
          "ul",
          { className: "space-y-3 text-sm text-purple-50" },
          React.createElement(
            "li",
            { className: "flex items-center gap-2.5" },
            React.createElement("span", {
              className: "w-2.5 h-2.5 rounded-full bg-fuchsia-400",
            }),
            "Kategoriya va qidiruv orqali tez topish"
          ),
          React.createElement(
            "li",
            { className: "flex items-center gap-2.5" },
            React.createElement("span", {
              className: "w-2.5 h-2.5 rounded-full bg-fuchsia-400",
            }),
            "Har bir mahsulot uchun alohida ko'rish oynasi"
          ),
          React.createElement(
            "li",
            { className: "flex items-center gap-2.5" },
            React.createElement("span", {
              className: "w-2.5 h-2.5 rounded-full bg-fuchsia-400",
            }),
            "Admin panelda qo'shish, tahrirlash va o'chirish"
          )
        )
      )
    )
  );
}