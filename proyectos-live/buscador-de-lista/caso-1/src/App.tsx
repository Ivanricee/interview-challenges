import type { Product } from "./types";

import React, { useEffect, useState } from "react";

import api from "./api";
const MXNFormat = (price: number) => {
  const mxnformat = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  });

  return mxnformat.format(price);
};

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState<string>("");
  const [filter, setFilter] = useState(
    () => localStorage.getItem("filter") ?? ""
  );

  const filterData = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    setFilter(value);
    localStorage.setItem("filter", value);
  };
  const filteredProducts = [...products].sort((a, b) => {
    if (filter === "price") return a.price - b.price;

    return a.title.localeCompare(b.title, "es-MX");
  });

  useEffect(() => {
    api.search(query.toLocaleLowerCase()).then(setProducts);
  }, [query]);

  return (
    <main>
      <h1>Tienda digitaloncy</h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          gap: 50,
        }}
      >
        <input
          name="text"
          placeholder="tv"
          type="text"
          onChange={(e) => setQuery(e.target.value)}
        />
        <div style={{ display: "flex", flexDirection: "column", width: "30%" }}>
          <label htmlFor="selectFilter">Filtrar por</label>
          <select id="selectFilter" value={filter} onChange={filterData}>
            <option disabled value="">
              Todos
            </option>
            <option value="price">Precio</option>
            <option value="title">Titulo</option>
          </select>
        </div>
      </div>
      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            <h4>{product.title}</h4>
            <p>{product.description}</p>
            <span>{MXNFormat(product.price)}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
