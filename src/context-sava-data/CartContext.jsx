import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

const CART_KEY = "lumen_cart";
const SAVE_KEY = "lumen_saved";

// requireKey = true សម្រាប់ cart (ទិន្នន័យចាស់ដែលគ្មាន key នឹងត្រូវច្រាន់ចោល)
function loadList(storageKey, requireKey = false) {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey)) || [];
    return data.filter(
      (item) => item.id !== undefined && (!requireKey || item.key),
    );
  } catch {
    return [];
  }
}

function makeKey(id, color, size) {
  return `${id}|${color ?? ""}|${size ?? ""}`;
}

function toSavedItem(product) {
  return {
    id: product.id,
    name: product.name,
    brand: product.produck,
    price: Number(product.total),
    img: product.Photo?.[0],
  };
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadList(CART_KEY, true));
  const [saved, setSaved] = useState(() => loadList(SAVE_KEY));

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
  }, [saved]);

  // ---------- Cart ----------
  function addToCart(product, { color = null, size = null } = {}) {
    const key = makeKey(product.id, color, size);
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [
        {
          key,
          id: product.id,
          name: product.name,
          brand: product.produck,
          price: Number(product.total),
          img: product.Photo?.[0],
          color,
          size,
          qty: 1,
        },
        ...prev,
      ];
    });
  }

  function increaseQty(key) {
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  }

  function decreaseQty(key) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty - 1 } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function deleteItem(key) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function clearCart() {
    setCart([]);
  }

  // ---------- Save (ចូលចិត្ត) ----------
  // បន្ថែមតែម្យ៉ាង (ចុចម្ដងទៀតមិនលុបទេ)
  function Add_save(product) {
    setSaved((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev
        : [toSavedItem(product), ...prev],
    );
  }

  // លុបចេញ
  function removeSave(id) {
    setSaved((prev) => prev.filter((item) => item.id !== id));
  }

  // ចុចម្ដងបន្ថែម ចុចម្ដងទៀតលុប
  function toggleSave(product) {
    setSaved((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [toSavedItem(product), ...prev],
    );
  }

  function isSaved(id) {
    return saved.some((item) => item.id === id);
  }

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const saveQty = saved.length;

  return (
    <CartContext.Provider
      value={{
        // ---------- Cart ----------
        cart, //ទិន្នន័យ	បញ្ជីទំនិញក្នុងកន្ត្រក
        totalQty, //ទិន្នន័យ	ចំនួនទំនិញសរុប
        totalPrice, //ទិន្នន័យ	តម្លៃសរុប
        addToCart, //អនុគមន៍	ដាក់ទំនិញចូលកន្ត្រក
        increaseQty, //អនុគមន៍	បង្កើនចំនួន
        decreaseQty, //អនុគមន៍	បន្ថយចំនួន (បើ 0 នឹងលុប)
        deleteItem, //អនុគមន៍	លុបទំនិញមួយ
        clearCart, //អនុគមន៍	សម្អាតកន្ត្រកទាំងអស់

        // ---------- Save ----------
        saved, //ទិន្នន័យ	បញ្ជីទំនិញដែលចូលចិត្ត
        saveQty, //ទិន្នន័យ	ចំនួនទំនិញដែលបាន save
        Add_save, //អនុគមន៍	បន្ថែមតែម្យ៉ាង
        removeSave, //អនុគមន៍	លុបចេញ
        toggleSave, //អនុគមន៍	បន្ថែម ឬលុប (ប្ដូរទៅមក)
        isSaved, //អនុគមន៍	ឆែកមើលថា save ហើយឬនៅ
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// call to do
// const { cart, totalPrice, addToCart } = useCart();       // ទំព័រ Cart
// const { saved, Add_save, removeSave, isSaved } = useCart(); // ទំព័រ Save

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
