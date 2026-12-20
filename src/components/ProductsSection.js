import React, { useState } from "react";

function svgUrl(svgMarkup) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgMarkup);
}

function headphonesArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="100%" stop-color="#7e22ce"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><circle cx="300" cy="180" r="125" fill="#a855f7" fill-opacity="0.22"/><path d="M185 195v-22c0-64 51-115 115-115s115 51 115 115v22" fill="none" stroke="#f3e8ff" stroke-width="16" stroke-linecap="round"/><rect x="155" y="172" width="44" height="86" rx="20" fill="#e9d5ff"/><rect x="401" y="172" width="44" height="86" rx="20" fill="#e9d5ff"/><rect x="199" y="186" width="16" height="58" rx="8" fill="#c084fc"/><rect x="385" y="186" width="16" height="58" rx="8" fill="#c084fc"/></svg>`
  );
}

function watchArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#9333ea"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><circle cx="300" cy="180" r="120" fill="#f5d0fe" fill-opacity="0.16"/><rect x="256" y="36" width="88" height="62" rx="14" fill="#c084fc"/><rect x="256" y="262" width="88" height="62" rx="14" fill="#c084fc"/><rect x="226" y="92" width="148" height="176" rx="34" fill="#faf5ff" stroke="#d8b4fe" stroke-width="8"/><rect x="244" y="110" width="112" height="140" rx="22" fill="#3b0764"/><circle cx="300" cy="180" r="38" fill="none" stroke="#e879f9" stroke-width="8"/><path d="M300 156v24l16 12" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/></svg>`
  );
}

function laptopArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="100%" stop-color="#6d28d9"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><circle cx="300" cy="175" r="125" fill="#d8b4fe" fill-opacity="0.16"/><rect x="165" y="76" width="270" height="172" rx="16" fill="#f3e8ff"/><rect x="181" y="92" width="238" height="140" rx="8" fill="#2e1065"/><circle cx="270" cy="162" r="30" fill="#a855f7" fill-opacity="0.55"/><circle cx="322" cy="162" r="30" fill="#e879f9" fill-opacity="0.55"/><rect x="115" y="248" width="370" height="20" rx="10" fill="#e9d5ff"/><rect x="265" y="252" width="70" height="8" rx="4" fill="#7e22ce"/></svg>`
  );
}

function keyboardArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#7e22ce"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><rect x="110" y="105" width="380" height="150" rx="22" fill="#faf5ff" stroke="#d8b4fe" stroke-width="6"/><g fill="#7e22ce"><rect x="136" y="132" width="32" height="28" rx="6"/><rect x="178" y="132" width="32" height="28" rx="6"/><rect x="220" y="132" width="32" height="28" rx="6"/><rect x="262" y="132" width="32" height="28" rx="6"/><rect x="304" y="132" width="32" height="28" rx="6"/><rect x="346" y="132" width="32" height="28" rx="6"/><rect x="388" y="132" width="76" height="28" rx="6"/><rect x="136" y="170" width="46" height="28" rx="6"/><rect x="192" y="170" width="32" height="28" rx="6"/><rect x="234" y="170" width="32" height="28" rx="6"/><rect x="276" y="170" width="32" height="28" rx="6"/><rect x="318" y="170" width="32" height="28" rx="6"/><rect x="360" y="170" width="104" height="28" rx="6"/><rect x="210" y="208" width="180" height="26" rx="6" fill="#a855f7"/></g></svg>`
  );
}

function mouseArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="100%" stop-color="#86198f"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><circle cx="300" cy="180" r="120" fill="#f5d0fe" fill-opacity="0.16"/><path d="M300 58v26" fill="none" stroke="#f3e8ff" stroke-width="8" stroke-linecap="round"/><rect x="228" y="84" width="144" height="212" rx="72" fill="#faf5ff" stroke="#d8b4fe" stroke-width="6"/><line x1="300" y1="84" x2="300" y2="165" stroke="#c084fc" stroke-width="5"/><rect x="291" y="116" width="18" height="38" rx="9" fill="#7e22ce"/></svg>`
  );
}

function powerbankArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#6b21a8"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><circle cx="300" cy="180" r="120" fill="#e9d5ff" fill-opacity="0.15"/><rect x="215" y="64" width="170" height="232" rx="28" fill="#faf5ff" stroke="#d8b4fe" stroke-width="6"/><polygon points="308,118 272,184 300,184 290,242 332,172 304,172" fill="#7e22ce"/><circle cx="268" cy="266" r="6" fill="#9333ea"/><circle cx="289" cy="266" r="6" fill="#9333ea"/><circle cx="310" cy="266" r="6" fill="#9333ea"/><circle cx="331" cy="266" r="6" fill="#d8b4fe"/></svg>`
  );
}

function projectorArt() {
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="100%" stop-color="#7e22ce"/></linearGradient></defs><rect width="600" height="360" fill="url(#bg)"/><polygon points="365,180 535,105 535,255" fill="#f5d0fe" fill-opacity="0.22"/><rect x="135" y="116" width="240" height="128" rx="26" fill="#faf5ff" stroke="#d8b4fe" stroke-width="6"/><circle cx="322" cy="180" r="36" fill="#3b0764"/><circle cx="322" cy="180" r="18" fill="#c084fc"/><rect x="168" y="146" width="84" height="14" rx="7" fill="#d8b4fe"/><rect x="168" y="172" width="56" height="14" rx="7" fill="#e9d5ff"/></svg>`
  );
}

function resolveProductImage(item) {
  const text = `${item.name || ""} ${item.category || ""}`.toLowerCase();
  if (text.includes("naushnik") || text.includes("quloqchin") || text.includes("audio")) return headphonesArt();
  if (text.includes("soat") || text.includes("watch") || text.includes("smart")) return watchArt();
  if (text.includes("noutbuk") || text.includes("laptop") || text.includes("kompyuter")) return laptopArt();
  if (text.includes("klaviatura") || text.includes("keyboard")) return keyboardArt();
  if (text.includes("sichqoncha") || text.includes("mouse")) return mouseArt();
  if (text.includes("quvvat") || text.includes("power") || text.includes("energiya")) return powerbankArt();
  if (text.includes("proyektor") || text.includes("media")) return projectorArt();
  return laptopArt();
}

function parsePrice(priceStr) {
  const num = parseFloat(String(priceStr || "0").replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

export default function ProductsSection({
  products,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  darkMode,
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const categories = [
    "Barchasi",
    "Sevimlilar",
    ...Array.from(new Set(products.map((item) => item.category).filter(Boolean))),
  ];

  let visibleProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "Barchasi" ||
      (selectedCategory === "Sevimlilar" && wishlist.includes(item.id)) ||
      item.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (item.name || "").toLowerCase().includes(q) ||
      (item.desc || "").toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (sortBy === "price-asc") {
    visibleProducts = [...visibleProducts].sort(
      (a, b) => parsePrice(a.price) - parsePrice(b.price)
    );
  } else if (sortBy === "price-desc") {
    visibleProducts = [...visibleProducts].sort(
      (a, b) => parsePrice(b.price) - parsePrice(a.price)
    );
  } else if (sortBy === "name") {
    visibleProducts = [...visibleProducts].sort((a, b) =>
      String(a.name || "").localeCompare(String(b.name || ""))
    );
  }

  return React.createElement(
    "section",
    {
      id: "products",
      className:
        "py-14 px-4 sm:px-6 lg:px-8 flex-1 transition-colors " +
        (darkMode ? "bg-slate-950 text-purple-50" : "bg-purple-50 text-purple-950"),
    },
    React.createElement(
      "div",
      { className: "max-w-7xl mx-auto" },
      React.createElement(
        "div",
        { className: "mb-8 text-center" },
        React.createElement(
          "h2",
          { className: "text-3xl font-bold" },
          "Mahsulotlar"
        ),
        React.createElement(
          "p",
          {
            className:
              "mt-2 text-sm " + (darkMode ? "text-purple-300" : "text-purple-700"),
          },
          "Kategoriya, qidiruv yoki narx bo'yicha saralang"
        )
      ),
      React.createElement(
        "div",
        {
          className:
            "flex flex-col lg:flex-row items-center justify-between gap-4 mb-10",
        },
        React.createElement(
          "div",
          { className: "flex flex-wrap items-center justify-center gap-2" },
          categories.map((cat) =>
            React.createElement(
              "button",
              {
                key: cat,
                type: "button",
                onClick: () => setSelectedCategory(cat),
                className:
                  selectedCategory === cat
                    ? "px-4 py-2 rounded-xl bg-purple-700 text-white text-sm font-semibold shadow-sm transition"
                    : "px-4 py-2 rounded-xl border text-sm font-medium transition " +
                      (darkMode
                        ? "bg-slate-900 border-purple-800 text-purple-200 hover:bg-purple-900"
                        : "bg-white border-purple-200 text-purple-900 hover:bg-purple-100"),
              },
              cat === "Sevimlilar" ? "Sevimlilar (" + wishlist.length + ")" : cat
            )
          )
        ),
        React.createElement(
          "div",
          { className: "flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto" },
          React.createElement(
            "select",
            {
              value: sortBy,
              onChange: (e) => setSortBy(e.target.value),
              className:
                "px-3.5 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 shadow-sm " +
                (darkMode
                  ? "bg-slate-900 border-purple-800 text-purple-100"
                  : "bg-white border-purple-200 text-purple-950"),
            },
            React.createElement("option", { value: "default" }, "Tartib: Standart"),
            React.createElement("option", { value: "price-asc" }, "Narx: Arzondan qimmatga"),
            React.createElement("option", { value: "price-desc" }, "Narx: Qimmatdan arzonga"),
            React.createElement("option", { value: "name" }, "Nomi: A-Z")
          ),
          React.createElement("input", {
            type: "text",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Mahsulot qidirish...",
            className:
              "w-full sm:w-56 px-4 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 shadow-sm " +
              (darkMode
                ? "bg-slate-900 border-purple-800 text-purple-100"
                : "bg-white border-purple-200 text-purple-950"),
          })
        )
      ),
      visibleProducts.length === 0
        ? React.createElement(
            "div",
            {
              className:
                "rounded-2xl p-10 text-center border text-sm " +
                (darkMode
                  ? "bg-slate-900 border-purple-800 text-purple-300"
                  : "bg-white border-purple-100 text-purple-700"),
            },
            "Bu bo'limda mahsulot topilmadi."
          )
        : React.createElement(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
            },
            visibleProducts.map((item) => {
              const isFav = wishlist.includes(item.id);
              return React.createElement(
                "div",
                {
                  key: item.id,
                  className:
                    "rounded-xl p-6 shadow-md border flex flex-col justify-between transition " +
                    (darkMode
                      ? "bg-slate-900 border-purple-800 hover:border-fuchsia-500"
                      : "bg-white border-purple-100 hover:border-purple-400"),
                },
                React.createElement(
                  "div",
                  null,
                  React.createElement(
                    "div",
                    { className: "flex items-center justify-between mb-3" },
                    React.createElement(
                      "span",
                      {
                        className:
                          "inline-block text-xs font-semibold px-3 py-1 rounded-full " +
                          (darkMode
                            ? "bg-purple-900 text-purple-200"
                            : "bg-purple-100 text-purple-800"),
                      },
                      item.category
                    ),
                    React.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: () => onToggleWishlist(item.id),
                        className:
                          "text-lg transition active:scale-90 " +
                          (isFav ? "text-fuchsia-500" : "text-purple-300 hover:text-fuchsia-400"),
                        title: isFav ? "Sevimlilardan olish" : "Sevimlilarga qo'shish",
                      },
                      isFav ? "♥" : "♡"
                    )
                  ),
                  React.createElement(
                    "h3",
                    { className: "text-lg font-bold" },
                    item.name
                  ),
                  React.createElement(
                    "p",
                    {
                      className:
                        "text-sm mt-2 " +
                        (darkMode ? "text-purple-200/80" : "text-gray-600"),
                    },
                    item.desc
                  )
                ),
                React.createElement(
                  "div",
                  {
                    className:
                      "mt-6 pt-4 border-t flex items-center justify-between gap-2 " +
                      (darkMode ? "border-purple-800" : "border-purple-100"),
                  },
                  React.createElement(
                    "span",
                    { className: "text-xl font-extrabold text-fuchsia-500" },
                    item.price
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
                          "px-3 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-semibold transition active:scale-95",
                      },
                      "+ Savat"
                    ),
                    React.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: () => setSelectedProduct(item),
                        className:
                          "px-3.5 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white text-xs font-semibold transition active:scale-95",
                      },
                      "Ko'rish"
                    )
                  )
                )
              );
            })
          )
    ),
    selectedProduct &&
      React.createElement(
        "div",
        {
          className:
            "fixed inset-0 z-50 flex items-center justify-center bg-purple-950/70 backdrop-blur-sm px-4 py-6",
          onClick: () => setSelectedProduct(null),
        },
        React.createElement(
          "div",
          {
            className:
              "rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border " +
              (darkMode
                ? "bg-slate-900 text-purple-50 border-purple-700"
                : "bg-white text-purple-950 border-purple-200"),
            onClick: (e) => e.stopPropagation(),
          },
          React.createElement(
            "div",
            { className: "relative h-64 bg-purple-900" },
            React.createElement("img", {
              src: resolveProductImage(selectedProduct),
              alt: selectedProduct.name,
              className: "w-full h-full object-cover",
            }),
            React.createElement(
              "button",
              {
                type: "button",
                onClick: () => setSelectedProduct(null),
                className:
                  "absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-purple-950 font-bold text-lg shadow-md flex items-center justify-center transition",
              },
              "×"
            ),
            React.createElement(
              "span",
              {
                className:
                  "absolute bottom-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-purple-950/80 text-purple-100 border border-purple-400/30",
              },
              selectedProduct.category
            )
          ),
          React.createElement(
            "div",
            { className: "p-6" },
            React.createElement(
              "div",
              { className: "flex items-start justify-between gap-4" },
              React.createElement(
                "h3",
                { className: "text-2xl font-extrabold" },
                selectedProduct.name
              ),
              React.createElement(
                "span",
                { className: "text-2xl font-black text-fuchsia-500 shrink-0" },
                selectedProduct.price
              )
            ),
            React.createElement(
              "p",
              {
                className:
                  "text-sm leading-relaxed mt-3 " +
                  (darkMode ? "text-purple-200" : "text-gray-600"),
              },
              selectedProduct.desc
            ),
            React.createElement(
              "div",
              { className: "mt-6 flex justify-end gap-3" },
              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => onAddToCart(selectedProduct),
                  className:
                    "px-5 py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-semibold shadow-md transition",
                },
                "Savatchaga qo'shish"
              ),
              React.createElement(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedProduct(null),
                  className:
                    "px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-sm font-semibold shadow-md transition",
                },
                "Yopish"
              )
            )
          )
        )
      )
  );
}