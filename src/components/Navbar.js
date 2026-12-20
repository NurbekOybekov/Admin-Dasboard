import React from "react";

function SunIcon() {
  return React.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-5 h-5 text-amber-300",
    },
    React.createElement("circle", { cx: "12", cy: "12", r: "4" }),
    React.createElement("path", {
      d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
    })
  );
}

function MoonIcon() {
  return React.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "w-5 h-5 text-purple-200",
    },
    React.createElement("path", {
      d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    })
  );
}

function HeartIcon() {
  return React.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className: "w-4 h-4 text-fuchsia-400",
    },
    React.createElement("path", {
      d: "M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z",
    })
  );
}

export default function Navbar({
  activeSection,
  onNavigate,
  onOpenAuthModal,
  cartCount,
  onOpenCart,
  wishlistCount,
  onOpenWishlist,
  darkMode,
  onToggleDarkMode,
}) {
  const linkClass = (section) =>
    activeSection === section
      ? "text-white font-semibold border-b-2 border-fuchsia-400 pb-1 transition"
      : "text-purple-100 hover:text-white pb-1 transition";

  return React.createElement(
    "header",
    {
      className:
        "bg-purple-900 text-white shadow-lg sticky top-0 z-50 border-b border-purple-800",
    },
    React.createElement(
      "div",
      {
        className:
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4",
      },
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => onNavigate("home"),
          className:
            "flex items-center gap-2 text-xl font-bold tracking-wide hover:text-purple-200 transition",
        },
        React.createElement(
          "div",
          {
            className:
              "w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-fuchsia-500 flex items-center justify-center shadow-md",
          },
          React.createElement(
            "span",
            { className: "text-white font-black text-sm" },
            "P"
          )
        ),
        "ProProduct"
      ),
      React.createElement(
        "nav",
        { className: "hidden md:flex items-center gap-8 text-sm font-medium" },
        React.createElement(
          "button",
          {
            type: "button",
            onClick: () => onNavigate("home"),
            className: linkClass("home"),
          },
          "Asosiy"
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: () => onNavigate("products"),
            className: linkClass("products"),
          },
          "Mahsulotlar"
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: () => onNavigate("about"),
            className: linkClass("about"),
          },
          "Biz haqimizda"
        )
      ),
      React.createElement(
        "div",
        { className: "flex items-center gap-2.5" },
        React.createElement(
          "button",
          {
            type: "button",
            onClick: onOpenWishlist,
            "aria-label": "Sevimlilar",
            title: "Sevimlilar",
            className:
              "px-3 py-2 rounded-lg bg-purple-800 hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold transition flex items-center gap-1.5",
          },
          React.createElement(HeartIcon),
          React.createElement(
            "span",
            {
              className:
                "px-1.5 py-0.5 rounded-full bg-white/15 text-xs font-bold",
            },
            String(wishlistCount)
          )
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: onToggleDarkMode,
            "aria-label": darkMode ? "Yorug' rejim" : "Tungi rejim",
            title: darkMode ? "Yorug' rejim" : "Tungi rejim",
            className:
              "p-2 rounded-lg bg-purple-800 hover:bg-purple-700 transition flex items-center justify-center",
          },
          darkMode ? React.createElement(SunIcon) : React.createElement(MoonIcon)
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: onOpenCart,
            className:
              "px-3.5 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs sm:text-sm font-semibold shadow-md transition flex items-center gap-1.5",
          },
          "Savatcha",
          React.createElement(
            "span",
            {
              className:
                "px-1.5 py-0.5 rounded-full bg-white/20 text-xs font-bold",
            },
            String(cartCount)
          )
        ),
        React.createElement(
          "button",
          {
            type: "button",
            onClick: onOpenAuthModal,
            className:
              "px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-semibold shadow-md transition active:scale-95",
          },
          "Admin"
        )
      )
    )
  );
}
