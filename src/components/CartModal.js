import React, { useState } from "react";

function parsePrice(priceStr) {
  const num = parseFloat(String(priceStr || "0").replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

export default function CartModal({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderSuccess,
  darkMode,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ordered, setOrdered] = useState(false);

  if (!isOpen) return null;

  const total = cart.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.qty,
    0
  );

  const handleOrder = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || cart.length === 0) return;
    setOrdered(true);
    setTimeout(() => {
      onClearCart();
      setName("");
      setPhone("");
      setOrdered(false);
      onClose();
      if (onOrderSuccess) onOrderSuccess();
    }, 1200);
  };

  return React.createElement(
    "div",
    {
      className:
        "fixed inset-0 z-50 flex items-center justify-center bg-purple-950/70 backdrop-blur-sm px-4 py-6",
      onClick: onClose,
    },
    React.createElement(
      "div",
      {
        className:
          (darkMode
            ? "bg-slate-900 text-purple-50 border-purple-700"
            : "bg-white text-purple-950 border-purple-200") +
          " rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden border flex flex-col",
        onClick: (e) => e.stopPropagation(),
      },
      React.createElement(
        "div",
        {
          className:
            "px-6 py-4 flex items-center justify-between border-b " +
            (darkMode ? "border-purple-800" : "border-purple-100"),
        },
        React.createElement(
          "h2",
          { className: "text-xl font-bold" },
          "Savatcha (" + cart.reduce((s, i) => s + i.qty, 0) + ")"
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: onClose,
            className:
              "w-8 h-8 rounded-full font-bold text-lg flex items-center justify-center transition " +
              (darkMode
                ? "hover:bg-purple-800 text-purple-200"
                : "hover:bg-purple-100 text-purple-800"),
          },
          "×"
        )
      ),
      ordered
        ? React.createElement(
            "div",
            { className: "p-10 text-center space-y-3" },
            React.createElement(
              "div",
              { className: "text-4xl" },
              "✓"
            ),
            React.createElement(
              "h3",
              { className: "text-xl font-bold text-fuchsia-500" },
              "Buyurtmangiz qabul qilindi!"
            ),
            React.createElement(
              "p",
              {
                className:
                  "text-sm " + (darkMode ? "text-purple-200" : "text-gray-600"),
              },
              "Tez orada siz bilan bog'lanamiz."
            )
          )
        : React.createElement(
            React.Fragment,
            null,
            React.createElement(
              "div",
              { className: "p-6 overflow-y-auto flex-1 space-y-3" },
              cart.length === 0
                ? React.createElement(
                    "p",
                    {
                      className:
                        "text-center text-sm py-8 " +
                        (darkMode ? "text-purple-300" : "text-purple-700"),
                    },
                    "Savatchangiz hozircha bo'sh."
                  )
                : cart.map((item) =>
                    React.createElement(
                      "div",
                      {
                        key: item.id,
                        className:
                          "p-3.5 rounded-xl border flex items-center justify-between gap-3 " +
                          (darkMode
                            ? "bg-slate-800 border-purple-800"
                            : "bg-purple-50 border-purple-100"),
                      },
                      React.createElement(
                        "div",
                        null,
                        React.createElement(
                          "h4",
                          { className: "font-bold text-sm" },
                          item.name
                        ),
                        React.createElement(
                          "p",
                          { className: "text-xs text-purple-500 font-semibold" },
                          item.price
                        )
                      ),
                      React.createElement(
                        "div",
                        { className: "flex items-center gap-2" },
                        React.createElement(
                          "button",
                          {
                            type: "button",
                            onClick: () => onUpdateQty(item.id, -1),
                            className:
                              "w-7 h-7 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-bold text-sm",
                          },
                          "-"
                        ),
                        React.createElement(
                          "span",
                          { className: "w-6 text-center text-sm font-bold" },
                          String(item.qty)
                        ),
                        React.createElement(
                          "button",
                          {
                            type: "button",
                            onClick: () => onUpdateQty(item.id, 1),
                            className:
                              "w-7 h-7 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-bold text-sm",
                          },
                          "+"
                        ),
                        React.createElement(
                          "button",
                          {
                            type: "button",
                            onClick: () => onRemoveItem(item.id),
                            className:
                              "ml-1 px-2 py-1 rounded-lg text-xs text-red-500 hover:bg-red-500/10 font-semibold",
                          },
                          "O'chirish"
                        )
                      )
                    )
                  )
            ),
            cart.length > 0 &&
              React.createElement(
                "form",
                {
                  onSubmit: handleOrder,
                  className:
                    "p-6 border-t space-y-3 " +
                    (darkMode
                      ? "border-purple-800 bg-slate-900"
                      : "border-purple-100 bg-purple-50/50"),
                },
                React.createElement(
                  "div",
                  { className: "flex items-center justify-between text-base font-extrabold" },
                  React.createElement("span", null, "Jami summa:"),
                  React.createElement(
                    "span",
                    { className: "text-fuchsia-500" },
                    "$" + total.toFixed(2)
                  )
                ),
                React.createElement(
                  "div",
                  { className: "grid grid-cols-1 sm:grid-cols-2 gap-3" },
                  React.createElement("input", {
                    type: "text",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: "Ismingiz",
                    required: true,
                    className:
                      "px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 " +
                      (darkMode
                        ? "bg-slate-800 border-purple-700 text-white"
                        : "bg-white border-purple-200 text-purple-950"),
                  }),
                  React.createElement("input", {
                    type: "text",
                    value: phone,
                    onChange: (e) => setPhone(e.target.value),
                    placeholder: "+998 90 000 00 00",
                    required: true,
                    className:
                      "px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 " +
                      (darkMode
                        ? "bg-slate-800 border-purple-700 text-white"
                        : "bg-white border-purple-200 text-purple-950"),
                  })
                ),
                React.createElement(
                  "button",
                  {
                    type: "submit",
                    className:
                      "w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-sm font-semibold shadow-md transition active:scale-95",
                  },
                  "Buyurtma berish"
                )
              )
          )
    )
  );
}

