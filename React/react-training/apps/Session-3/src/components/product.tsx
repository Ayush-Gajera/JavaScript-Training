import { useEffect, useState } from "react";

export interface ProductType {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
}

interface StateType {
  products: ProductType[];
  page: number;
  limit: number;
  total: number;
  loading: boolean;
  search: string;
  sort: string;
  infinite: boolean; 
}

export default function Product() {
  const [state, setState] = useState<StateType>({
    products: [],
    page: 0,
    limit: 10,
    total: 0,
    loading: false,
    search: "",
    sort: "",
    infinite: false,
  });
  const getUrl = () => {
    const skip = state.page * state.limit;
    let baseurl="https://dummyjson.com/products";
    let url = `?limit=${state.limit}&skip=${skip}`;
    if (state.search) {
       baseurl += "/search";
       url += `&q=${state.search}`;
    }
    if (state.sort) {
      url+=`&sortBy=price&order=${state.sort}`;
    }
    
    
    baseurl+=url;
    return baseurl;
  };
  const fetchProducts = async () => {
    try {
      setState((prev) => ({ ...prev, loading: true }));

      const res = await fetch(getUrl());
      const data = await res.json();

      setState((prev) => ({
        ...prev,
        loading: false,
        total: data.total,
        products:
          prev.infinite && prev.page > 0
            ? [...prev.products, ...data.products]
            : data.products, 
      }));
    } catch (err) {
      console.log(err);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

 
  useEffect(() => {
    fetchProducts();
  }, [state.page, state.search, state.sort]);

  const handleScroll = () => {
    if (!state.infinite) return;

    if (
      window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 100 &&
      !state.loading &&
      state.products.length < state.total
    ) {
      setState((prev) => ({
        ...prev,
        page: prev.page + 1,
      }));
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [state.infinite, state.loading, state.products]);


  const handleSearch = (value: string) => {
    setState((prev) => ({
      ...prev,
      search: value,
      page: 0,
    }));
  };

  const handleSort = (value: string) => {
    setState((prev) => ({
      ...prev,
      sort: value,
      page: 0,
    }));
  };

  const handleNext = () => {
    if (state.products.length < state.total) {
      setState((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  const handlePrev = () => {
    if (state.page > 0) {
      setState((prev) => ({ ...prev, page: prev.page - 1 }));
    }
  };

  const toggleInfinite = () => {
    setState((prev) => ({
      ...prev,
      infinite: !prev.infinite,
      page: 0,
      products: [],
    }));
  };

  const handleDelete = (id: number) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  return (
    <>
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search"
        onChange={(e) => handleSearch(e.target.value)}
      />

      <select onChange={(e) => handleSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="asc">Low to High</option>
        <option value="desc">High to Low</option>
      </select>

      <button onClick={handlePrev}>Prev</button>
      <button onClick={handleNext}>Next</button>

      <button onClick={toggleInfinite}>
        {state.infinite ? "Disable Infinite" : "Enable Infinite"}
      </button>

      {state.loading && <p>Loading...</p>}

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Img</th>
            <th>Title</th>
            <th>Category</th>
            <th>Description</th>
            <th>Price</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {state.products.map((p) => (
            <tr key={p.id}>
              <td>
                <img src={p.thumbnail} width="80" />
              </td>
              <td>{p.title}</td>
              <td>{p.category}</td>
              <td>{p.description}</td>
              <td>${p.price}</td>
              <td onClick={() => handleDelete(p.id)}>Delete</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
