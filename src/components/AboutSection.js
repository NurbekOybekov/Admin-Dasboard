import React from "react";

export default function AboutSection() {
  return React.createElement(
    "section",
    {
      id: "about",
      className:
        "bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-purple-100",
    },
    React.createElement(
      "div",
      { className: "max-w-7xl mx-auto" },
      React.createElement(
        "div",
        { className: "max-w-3xl mx-auto text-center mb-12" },
        React.createElement(
          "span",
          {
            className:
              "inline-block text-xs font-semibold px-3.5 py-1 rounded-full bg-purple-100 text-purple-800 mb-3",
          },
          "Biz haqimizda"
        ),
        React.createElement(
          "h2",
          { className: "text-3xl font-bold text-purple-950" },
          "Zamonaviy gadjet va aksessuarlar platformasi"
        ),
        React.createElement(
          "p",
          { className: "text-purple-700 mt-3 text-sm sm:text-base leading-relaxed" },
          "ProProduct kundalik ish va dam olish uchun qulay, ishonchli va zamonaviy mahsulotlarni bir joyda jamlaydi."
        )
      ),
      React.createElement(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-3 gap-6" },
        React.createElement(
          "div",
          {
            className:
              "p-6 rounded-2xl bg-purple-50 border border-purple-100 shadow-sm",
          },
          React.createElement(
            "h3",
            { className: "text-lg font-bold text-purple-950 mb-2" },
            "Tezkor boshqaruv"
          ),
          React.createElement(
            "p",
            { className: "text-sm text-gray-600" },
            "Admin panel orqali mahsulotlarni qo'shish, o'zgartirish va o'chirish bir zumda amalga oshadi."
          )
        ),
        React.createElement(
          "div",
          {
            className:
              "p-6 rounded-2xl bg-purple-50 border border-purple-100 shadow-sm",
          },
          React.createElement(
            "h3",
            { className: "text-lg font-bold text-purple-950 mb-2" },
            "Aniq ma'lumot"
          ),
          React.createElement(
            "p",
            { className: "text-sm text-gray-600" },
            "Har bir mahsulot kartasida narx, kategoriya va batafsil ko'rish oynasi mavjud."
          )
        ),
        React.createElement(
          "div",
          {
            className:
              "p-6 rounded-2xl bg-purple-50 border border-purple-100 shadow-sm",
          },
          React.createElement(
            "h3",
            { className: "text-lg font-bold text-purple-950 mb-2" },
            "Qulay interfeys"
          ),
          React.createElement(
            "p",
            { className: "text-sm text-gray-600" },
            "Kompyuter va telefon ekranlariga moslashgan yagona binafsha dizayn."
          )
        )
      )
    )
  );
}
