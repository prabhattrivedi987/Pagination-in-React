import React, { useEffect, useState } from "react";

const useFetchData = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://dummyjson.com/products?limit=500");
      const jsonData = await response.json();
      setProducts(jsonData.products);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };
  console.log(products);
  return { products, loading };
};

export default useFetchData;
