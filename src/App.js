import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.js";
import HeroSection from "./components/HeroSection.js";
import ProductsSection from "./components/ProductsSection.js";
import AboutSection from "./components/AboutSection.js";
import Footer from "./components/Footer.js";
import RegisterModal from "./components/RegisterModal.js";
import CartModal from "./components/CartModal.js";
import WishlistModal from "./components/WishlistModal.js";
import Login from "./pages/Login.js";
import Dashboard from "./pages/Dasboard.js";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Binafsha Smart Soat",
    price: "$79",
    category: "Gadjetlar",
    desc: "Zamonaviy dizayn va uzoq muddatli batareya bilan jihozlangan aqlli soat.",
  },
  {
    id: 2,
    name: "Simsiz Quloqchin Pro",
    price: "$59",
    category: "Audio",
    desc: "Toza ovoz va shovqinni kamaytiruvchi qulay simsiz quloqchin.",
  },
  {
    id: 3,
    name: "Mexanik Klaviatura",
    price: "$95",
    category: "Aksessuar",
    desc: "Binafsha yoritgichli va yumshoq tugmali ixcham klaviatura.",
  },
  {
    id: 4,
    name: "Portativ Quvvatlagich",
    price: "$45",
    category: "Energiya",
    desc: "Tezkor quvvatlash funksiyasiga ega 20000 mAh sig'imli powerbank.",
  },
  {
    id: 5,
    name: "Ergonomik Sichqoncha",
    price: "$39",
    category: "Aksessuar",
    desc: "Uzoq ishlash uchun qulay shakldagi simsiz kompyuter sichqonchasi.",
  },
  {
    id: 6,
    name: "Mini Proyektor",
    price: "$149",
    category: "Media",
    desc: "Uy kinoteatri uchun ixcham va yorqin tasvir beruvchi proyektor.",
  },
];

function loadJson(key, fallback) {
  const saved = localStorage.getItem(key);
  if (!saved) return fallback;
  try {
    return JSON.parse(saved);
  } catch (e) {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [activeSection, setActiveSection] = useState("home");
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [darkMode, setDarkMode] = useState(() => loadJson("darkMode", false));
  const [products, setProducts] = useState(() =>
    loadJson("products", INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState(() => loadJson("cart", []));
  const [wishlist, setWishlist] = useState(() => loadJson("wishlist", []));

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 2400);
  };

  const handleNavigate = (target) => {
    setPage("home");
    setActiveSection(target);
    setTimeout(() => {
      if (target === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(product.name + " savatchaga qo'shildi!");
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (id) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo'shildi"
      );
      return exists ? prev.filter((itemId) => itemId !== id) : [...prev, id];
    });
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast("Yangi mahsulot qo'shildi!");
  };

  const handleUpdateProduct = (updated) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
    showToast("Mahsulot yangilandi!");
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    setWishlist((prev) => prev.filter((itemId) => itemId !== id));
    showToast("Mahsulot o'chirildi");
  };

  const handleResetProducts = () => {
    setProducts(INITIAL_PRODUCTS);
    showToast("Standart mahsulotlar tiklandi!");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const renderPage = () => {
    if (page === "login" && typeof Login === "function") {
      return React.createElement(Login, {
        onLoginSuccess: () => setPage("admin"),
      });
    }
    if (page === "admin" && typeof Dashboard === "function") {
      return React.createElement(Dashboard, {
        onLogout: () => {
          setPage("home");
          setActiveSection("home");
        },
        products,
        onAddProduct: handleAddProduct,
        onUpdateProduct: handleUpdateProduct,
        onDeleteProduct: handleDeleteProduct,
        onResetProducts: handleResetProducts,
      });
    }
    return React.createElement(
      React.Fragment,
      null,
      typeof HeroSection === "function" &&
        React.createElement(HeroSection, {
          onExplore: () => handleNavigate("products"),
        }),
      typeof ProductsSection === "function" &&
        React.createElement(ProductsSection, {
          products,
          onAddToCart: handleAddToCart,
          wishlist,
          onToggleWishlist: handleToggleWishlist,
          darkMode,
        }),
      typeof AboutSection === "function" && React.createElement(AboutSection)
    );
  };

  return React.createElement(
    "div",
    {
      className:
        "min-h-screen flex flex-col transition-colors " +
        (darkMode ? "bg-slate-950" : "bg-purple-50"),
    },
    page !== "admin" &&
      typeof Navbar === "function" &&
      React.createElement(Navbar, {
        activeSection,
        onNavigate: handleNavigate,
        onOpenAuthModal: () => setIsRegisterOpen(true),
        cartCount,
        onOpenCart: () => setIsCartOpen(true),
        wishlistCount: wishlist.length,
        onOpenWishlist: () => setIsWishlistOpen(true),
        darkMode,
        onToggleDarkMode: () => setDarkMode((prev) => !prev),
      }),
    renderPage(),
    page !== "admin" &&
      typeof Footer === "function" &&
      React.createElement(Footer, {
        onNavigate: handleNavigate,
        onOpenAuthModal: () => setIsRegisterOpen(true),
      }),
    typeof RegisterModal === "function" &&
      React.createElement(RegisterModal, {
        isOpen: isRegisterOpen,
        onClose: () => setIsRegisterOpen(false),
        onRegisterSuccess: () => setPage("admin"),
      }),
    typeof WishlistModal === "function" &&
      React.createElement(WishlistModal, {
        isOpen: isWishlistOpen,
        onClose: () => setIsWishlistOpen(false),
        products,
        wishlist,
        onToggleWishlist: handleToggleWishlist,
        onAddToCart: handleAddToCart,
        darkMode,
      }),
    typeof CartModal === "function" &&
      React.createElement(CartModal, {
        isOpen: isCartOpen,
        onClose: () => setIsCartOpen(false),
        cart,
        onUpdateQty: handleUpdateQty,
        onRemoveItem: handleRemoveCartItem,
        onClearCart: () => setCart([]),
        onOrderSuccess: () => showToast("Buyurtmangiz qabul qilindi!"),
        darkMode,
      }),
    toast &&
      React.createElement(
        "div",
        {
          className:
            "fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl bg-purple-900 text-white text-sm font-semibold shadow-2xl border border-fuchsia-400/50",
        },
        toast
      )
  );
}
