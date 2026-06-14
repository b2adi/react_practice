import { useState, useEffect, useMemo } from "react";

import useFetch from "./useFetch";

const initialAPI = "https://fakestoreapi.com/products?sort=asc";

const ParentComponent = () => {
  const [order, setOrder] = useState("asc");
  const { data, loading, error } = useFetch(initialAPI);

  const sortedData = useMemo(() => {
    if (order === "asc" && data?.length >= 1) {
      return [...data]?.sort((a, b) => a.price - b.price);
    }
    if (order === "desc" && data?.length >= 1) {
      return [...data]?.sort((a, b) => b.price - a.price);
    }
  }, [data, order]);

  useEffect(() => {
    console.log("changes");
  }, [sortedData]);

  const orderChange = (e) => {
    setOrder(e?.target?.value);
  };

  return (
    <>
      <label htmlFor="order">Select Order </label>
      <select name="order" id="order" onChange={orderChange}>
        <option value="asc">ASC</option>
        <option value="desc">DESC</option>
      </select>
      {loading && <p>Loading....</p>}
      {error && <p>Something went wrong</p>}
      {sortedData?.map((item) => {
        return (
          <div key={item?.id}>
            <p>
              {item?.title} <strong>{item?.price}</strong>
            </p>
          </div>
        );
      })}
    </>
  );
};
export default ParentComponent;
