import { useState, useEffect } from "react";

const useFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    makeAPIcall(endpoint);
  }, [endpoint]);

  const makeAPIcall = async (url) => {
    setLoading(true);
    try {
      const data = await fetch(url);
      const response = await data.json();
      setData(response);
      setError(false);
    } catch (err) {
      setError(err);
    }
    setLoading(false);
  };
  return { data, loading, error };
};

export default useFetch;
