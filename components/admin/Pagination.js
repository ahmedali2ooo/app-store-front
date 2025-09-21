import React from "react";
import { Button } from "../ui/button";

const Pagination = ({ page, setPage, meta }) => {
  return (
    <div className="flex flex-row p-5 justify-between">
      <Button
        className="bg-primary"
        disabled={page === 1}
        onClick={() => {
          if (page > 1) setPage((prev) => --prev);
        }}
      >
        Previous
      </Button>
      <Button
        className="bg-primary"
        disabled={!meta.hasNext}
        onClick={() => setPage((prev) => ++prev)}
      >
        Next
      </Button>
    </div>
  );
};

export default Pagination;
