import React from "react";

const Pagination = ({ currentPage, setCurrentPage, numberOfPages }) => {
  const handlePrevClick = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleNextClick = () => {
    setCurrentPage((next) => next + 1);
  };
  return (
    <div>
      <button
        className="span-btn"
        onClick={handlePrevClick}
        disabled={currentPage === 0}
      >
        ◀️
      </button>
      {[...Array(numberOfPages).keys()].map((n) => (
        <div
          key={n}
          className={`pages ${n === currentPage ? "active" : ""}`}
          onClick={() => setCurrentPage(n)}
        >
          {n}
        </div>
      ))}
      <button
        className="span-btn"
        onClick={handleNextClick}
        disabled={currentPage === numberOfPages - 1}
      >
        ▶️
      </button>
    </div>
  );
};

export default Pagination;
