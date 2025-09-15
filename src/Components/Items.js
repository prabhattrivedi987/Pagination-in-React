import React, { useState } from "react";
import Card from "./Card";
import "./Items.css";
import { PAGE_SIZE } from "./Constants";
import useFetchData from "./useFetchData";
import Pagination from "./Pagination";

const Items = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const { products, loading } = useFetchData();
  //   console.log(products);

  console.log(products);
  const numberOfPages = Math.ceil(products.length / PAGE_SIZE);
  console.log(numberOfPages);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return (
    <div className="container">
      {!loading ? (
        <h1>Loading...</h1>
      ) : (
        <>
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            numberOfPages={numberOfPages}
          />
          <div className="item-container">
            {products.slice(start, end).map((item) => (
              <Card item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Items;
