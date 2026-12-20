import React from "react";

export default function WishlistModal({
  isOpen,
  onClose,
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  darkMode,
}) {
  if (!isOpen) return null;

  const favoriteProducts = products.filter((item) => wishlist.includes(item.id));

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
          " rounded-2xl shadow-2xl w-full max-w-lg max-h-[88vh] overflow-hidden border flex flex-col",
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
          "div",
          { className: "flex items-center gap-2" },
          React.createElement(
            "svg",
            {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 24 24",
              fill: "currentColor",
              className: "w-5 h-5 text-fuchsia-500",
            },
            React.createElement("path", {
              d: "M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z",
            })
          ),
          React.createElement(
            "h2",
            { className: "text-xl font-bold" },
            "Sevimlilar (" + favoriteProducts.length + ")"
          )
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
      React.createElement(
        "div",
        { className: "p-6 overflow-y-auto flex-1 space-y-3" },
        favoriteProducts.length === 0
          ? React.createElement(
              "p",
              {
                className:
                  "text-center text-sm py-8 " +
                  (darkMode ? "text-purple-300" : "text-purple-700"),
              },
              "Sevimli mahsulotlar hozircha yo'q."
            )
          : favoriteProducts.map((item) =>
              React.createElement(
                "div",
                {
                  key: item.id,
                  className:
                    "p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 " +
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
                    { className: "text-xs font-semibold text-fuchsia-500 mt-0.5" },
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
                      onClick: () => onAddToCart(item),
                      className:
                        "px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-600 text-white text-xs font-semibold transition",
                    },
                    "+ Savat"
                  ),
                  React.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => onToggleWishlist(item.id),
                      className:
                        "px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 hover:bg-red-500/10 transition",
                    },
                    "Olib tashlash"
                  )
                )
              )
            )
      )
    )
  );
}