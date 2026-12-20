import React, { useState } from "react";

export default function Dashboard({
  onLogout,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetProducts,
}) {
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    desc: "",
  });

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: "", price: "", category: "", desc: "" });
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      price: item.price,
      category: item.category,
      desc: item.desc,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanData = {
      name: formData.name.trim(),
      price: formData.price.trim(),
      category: formData.category.trim(),
      desc: formData.desc.trim(),
    };
    if (
      !cleanData.name ||
      !cleanData.price ||
      !cleanData.category ||
      !cleanData.desc
    ) {
      return;
    }

    if (editingId) {
      onUpdateProduct({ id: editingId, ...cleanData });
    } else {
      onAddProduct({ id: Date.now(), ...cleanData });
    }
    resetForm();
  };

  const filteredProducts = products.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return React.createElement(
    "div",
    { className: "min-h-screen flex flex-col lg:flex-row bg-purple-50" },
    React.createElement(
      "aside",
      {
        className:
          "w-full lg:w-64 bg-gradient-to-b from-purple-950 via-purple-900 to-purple-950 text-white p-6 flex flex-col justify-between shadow-xl",
      },
      React.createElement(
        "div",
        null,
        React.createElement(
          "div",
          { className: "flex items-center gap-3 mb-8" },
          React.createElement(
            "div",
            {
              className:
                "w-9 h-9 rounded-xl bg-gradient-to-br from-purple-400 to-fuchsia-500 flex items-center justify-center font-black text-white shadow-md",
            },
            "A"
          ),
          React.createElement(
            "div",
            null,
            React.createElement(
              "h1",
              { className: "text-lg font-bold leading-tight" },
              "Admin Panel"
            ),
            React.createElement(
              "p",
              { className: "text-xs text-purple-300" },
              "Mahsulot boshqaruvi"
            )
          )
        ),
        React.createElement(
          "div",
          {
            className:
              "bg-purple-800/50 border border-purple-700/60 rounded-xl p-4 mb-6",
          },
          React.createElement(
            "p",
            { className: "text-xs text-purple-200" },
            "Jami mahsulotlar"
          ),
          React.createElement(
            "p",
            { className: "text-2xl font-extrabold text-white mt-1" },
            String(products.length)
          )
        ),
        React.createElement(
          "div",
          { className: "space-y-2.5" },
          React.createElement(
            "button",
            {
              type: "button",
              onClick: onLogout,
              className:
                "w-full text-left px-4 py-2.5 rounded-xl bg-purple-800/80 hover:bg-purple-700 text-sm font-medium text-purple-100 transition",
            },
            "Asosiy sahifaga qaytish"
          ),
          React.createElement(
            "button",
            {
              type: "button",
              onClick: () => {
                resetForm();
                onResetProducts();
              },
              className:
                "w-full text-left px-4 py-2.5 rounded-xl bg-purple-900/90 hover:bg-purple-800 border border-purple-700/60 text-sm font-medium text-purple-200 transition",
            },
            "Standartni tiklash"
          )
        )
      ),
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            localStorage.removeItem("isAuth");
            onLogout();
          },
          className:
            "w-full mt-6 py-2.5 px-4 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-semibold shadow-md transition",
        },
        "Chiqish"
      )
    ),
    React.createElement(
      "main",
      { className: "flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto" },
      React.createElement(
        "div",
        {
          className:
            "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7",
        },
        React.createElement(
          "div",
          null,
          React.createElement(
            "h2",
            { className: "text-2xl sm:text-3xl font-extrabold text-purple-950" },
            "Mahsulotlar boshqaruvi"
          ),
          React.createElement(
            "p",
            { className: "text-sm text-purple-700 mt-1" },
            "Yangi mahsulot qo'shing, mavjudini tahrirlang yoki o'chiring"
          )
        ),
        React.createElement("input", {
          type: "text",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          placeholder: "Nomi yoki kategoriya bo'yicha qidirish...",
          className:
            "w-full sm:w-72 px-4 py-2.5 rounded-xl bg-white border border-purple-200 text-sm text-purple-950 focus:outline-none focus:ring-2 focus:ring-purple-600 shadow-sm",
        })
      ),
      React.createElement(
        "form",
        {
          onSubmit: handleSubmit,
          className:
            "bg-white p-6 rounded-2xl shadow-md border border-purple-100 mb-8 space-y-4",
        },
        React.createElement(
          "div",
          { className: "flex items-center justify-between" },
          React.createElement(
            "h3",
            { className: "text-lg font-bold text-purple-950" },
            editingId ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"
          ),
          editingId &&
            React.createElement(
              "span",
              {
                className:
                  "text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800",
              },
              "Tahrirlash rejimi"
            )
        ),
        React.createElement(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-3 gap-4" },
          React.createElement("input", {
            type: "text",
            value: formData.name,
            onChange: (e) => setFormData({ ...formData, name: e.target.value }),
            placeholder: "Mahsulot nomi",
            required: true,
            className:
              "px-4 py-2.5 rounded-xl border border-purple-200 text-sm text-purple-950 focus:outline-none focus:ring-2 focus:ring-purple-600",
          }),
          React.createElement("input", {
            type: "text",
            value: formData.price,
            onChange: (e) => setFormData({ ...formData, price: e.target.value }),
            placeholder: "Narxi (masalan: $89)",
            required: true,
            className:
              "px-4 py-2.5 rounded-xl border border-purple-200 text-sm text-purple-950 focus:outline-none focus:ring-2 focus:ring-purple-600",
          }),
          React.createElement("input", {
            type: "text",
            value: formData.category,
            onChange: (e) =>
              setFormData({ ...formData, category: e.target.value }),
            placeholder: "Kategoriya (masalan: Gadjetlar)",
            required: true,
            className:
              "px-4 py-2.5 rounded-xl border border-purple-200 text-sm text-purple-950 focus:outline-none focus:ring-2 focus:ring-purple-600",
          })
        ),
        React.createElement("input", {
          type: "text",
          value: formData.desc,
          onChange: (e) => setFormData({ ...formData, desc: e.target.value }),
          placeholder: "Mahsulot tavsifi",
          required: true,
          className:
            "w-full px-4 py-2.5 rounded-xl border border-purple-200 text-sm text-purple-950 focus:outline-none focus:ring-2 focus:ring-purple-600",
        }),
        React.createElement(
          "div",
          { className: "flex items-center justify-end gap-3 pt-1" },
          editingId &&
            React.createElement(
              "button",
              {
                type: "button",
                onClick: resetForm,
                className:
                  "px-4 py-2.5 rounded-xl border border-purple-200 text-purple-900 text-sm font-medium hover:bg-purple-50 transition",
              },
              "Bekor qilish"
            ),
          React.createElement(
            "button",
            {
              type: "submit",
              className:
                "px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-sm font-semibold shadow-md transition active:scale-95",
            },
            editingId ? "O'zgarishni saqlash" : "Mahsulot qo'shish"
          )
        )
      ),
      React.createElement(
        "div",
        { className: "space-y-4" },
        filteredProducts.length === 0
          ? React.createElement(
              "div",
              {
                className:
                  "bg-white p-8 rounded-2xl border border-purple-100 text-center text-purple-700 text-sm",
              },
              "Mos mahsulot topilmadi."
            )
          : filteredProducts.map((item) =>
              React.createElement(
                "div",
                {
                  key: item.id,
                  className:
                    "bg-white p-5 rounded-2xl shadow-sm border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-purple-300 transition",
                },
                React.createElement(
                  "div",
                  null,
                  React.createElement(
                    "div",
                    { className: "flex flex-wrap items-center gap-2.5" },
                    React.createElement(
                      "h4",
                      { className: "text-lg font-bold text-purple-950" },
                      item.name
                    ),
                    React.createElement(
                      "span",
                      {
                        className:
                          "text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800",
                      },
                      item.category
                    ),
                    React.createElement(
                      "span",
                      { className: "text-sm font-extrabold text-purple-700" },
                      item.price
                    )
                  ),
                  React.createElement(
                    "p",
                    { className: "text-sm text-gray-600 mt-1.5" },
                    item.desc
                  )
                ),
                React.createElement(
                  "div",
                  { className: "flex items-center gap-2.5 shrink-0" },
                  React.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => startEdit(item),
                      className:
                        "px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-sm font-medium transition",
                    },
                    "O'zgartirish"
                  ),
                  React.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        if (editingId === item.id) {
                          resetForm();
                        }
                        onDeleteProduct(item.id);
                      },
                      className:
                        "px-4 py-2 rounded-xl border border-purple-200 text-purple-950 hover:bg-purple-50 text-sm font-medium transition",
                    },
                    "O'chirish"
                  )
                )
              )
            )
      )
    )
  );
}
