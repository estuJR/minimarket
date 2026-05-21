import { useEffect, useState } from "react";
import { products } from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");
  const [tag, setTag] = useState("Todas");
  const [sort, setSort] = useState("default");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    payment: "",
  });

  const [errors, setErrors] = useState({});
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const categories = ["Todas", ...new Set(products.map((product) => product.category))];
  const tags = ["Todas", ...new Set(products.map((product) => product.tag))];

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "Todas" ? true : product.category === category
    )
    .filter((product) => (tag === "Todas" ? true : product.tag === tag))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      if (existingProduct.quantity >= product.stock) {
        alert("No hay más stock disponible para este producto.");
        return;
      }

      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          if (item.quantity >= item.stock) {
            alert("Ya alcanzaste el stock máximo disponible.");
            return item;
          }

          return { ...item, quantity: item.quantity + 1 };
        }

        return item;
      })
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeProduct = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setSummary(null);
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "El nombre completo es obligatorio.";
    }

    if (!form.email.trim()) {
      newErrors.email = "El correo electrónico es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "El correo no tiene un formato válido.";
    }

    if (!form.address.trim()) {
      newErrors.address = "La dirección es obligatoria.";
    }

    if (!form.payment) {
      newErrors.payment = "Debe seleccionar un método de pago.";
    }

    if (cart.length === 0) {
      newErrors.cart = "El carrito está vacío.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckout = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSummary({
      buyer: form,
      items: cart,
      total,
    });

    setCart([]);
    setForm({
      fullName: "",
      email: "",
      address: "",
      payment: "",
    });
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <h1>MiniMarket Web</h1>
          <p>
            Simulador de tienda online con catálogo, filtros, carrito de compras,
            persistencia con localStorage y checkout simulado.
          </p>
        </div>
      </header>

      <main className="layout">
        <section className="store">
          <div className="filters">
            <input
              type="text"
              placeholder="Buscar producto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select value={tag} onChange={(e) => setTag(e.target.value)}>
              {tags.map((itemTag) => (
                <option key={itemTag} value={itemTag}>
                  {itemTag}
                </option>
              ))}
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Ordenar por precio</option>
              <option value="low">Menor a mayor</option>
              <option value="high">Mayor a menor</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="image-box">
                  <img src={product.image} alt={product.name} />
                  {product.tag && <span className="tag">{product.tag}</span>}
                </div>

                <div className="product-info">
                  <p className="category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="description">{product.description}</p>
                  <p className="stock">Stock disponible: {product.stock}</p>
                  <p className="price">Q{product.price.toFixed(2)}</p>

                  <button onClick={() => addToCart(product)}>
                    Agregar al carrito
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="cart-section">
          <h2>Carrito de compras</h2>

          {errors.cart && <p className="error">{errors.cart}</p>}

          {cart.length === 0 ? (
            <p className="empty-cart">No hay productos en el carrito.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <h4>{item.name}</h4>
                    <p>Q{item.price.toFixed(2)} c/u</p>
                    <p>Subtotal: Q{(item.price * item.quantity).toFixed(2)}</p>
                  </div>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>

                  <button className="remove" onClick={() => removeProduct(item.id)}>
                    Eliminar
                  </button>
                </div>
              ))}

              <div className="total-box">
                <strong>Total:</strong>
                <span>Q{total.toFixed(2)}</span>
              </div>

              <button className="clear" onClick={clearCart}>
                Vaciar carrito
              </button>
            </>
          )}

          <form className="checkout-form" onSubmit={handleCheckout}>
            <h2>Checkout simulado</h2>

            <label>
              Nombre completo
              <input
                type="text"
                value={form.fullName}
                onChange={(e) =>
                  setForm({ ...form, fullName: e.target.value })
                }
              />
              {errors.fullName && <span className="error">{errors.fullName}</span>}
            </label>

            <label>
              Correo electrónico
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </label>

            <label>
              Dirección
              <textarea
                value={form.address}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
              />
              {errors.address && <span className="error">{errors.address}</span>}
            </label>

            <label>
              Método de pago
              <select
                value={form.payment}
                onChange={(e) =>
                  setForm({ ...form, payment: e.target.value })
                }
              >
                <option value="">Seleccione una opción</option>
                <option value="Tarjeta">Tarjeta</option>
                <option value="Transferencia">Transferencia</option>
                <option value="Contra entrega">Contra entrega</option>
              </select>
              {errors.payment && <span className="error">{errors.payment}</span>}
            </label>

            <button type="submit" className="checkout-button">
              Finalizar compra
            </button>
          </form>

          {summary && (
            <div className="summary">
              <h2>Resumen de compra</h2>

              <p>
                <strong>Cliente:</strong> {summary.buyer.fullName}
              </p>

              <p>
                <strong>Correo:</strong> {summary.buyer.email}
              </p>

              <p>
                <strong>Dirección:</strong> {summary.buyer.address}
              </p>

              <p>
                <strong>Método de pago:</strong> {summary.buyer.payment}
              </p>

              <h3>Productos comprados</h3>

              {summary.items.map((item) => (
                <p key={item.id}>
                  {item.name} x {item.quantity} = Q
                  {(item.price * item.quantity).toFixed(2)}
                </p>
              ))}

              <h3>Total pagado: Q{summary.total.toFixed(2)}</h3>
            </div>
          )}
        </aside>
      </main>

      <footer className="footer">
        <p>
          MiniMarket Web - Laboratorio React, Vite, Next.js, CSS, Git y GitHub Pages.
        </p>
      </footer>
    </div>
  );
}

export default App;