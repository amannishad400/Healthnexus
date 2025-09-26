import React from "react";

const Searchbar = () => {
  return (
    <div className="input-group mt-3 shadow-sm">
      <input type="text" className="form-control" placeholder="Search doctor or speciality..." />
      <button className="btn btn-primary">Search</button>
    </div>
  );
};

export default Searchbar;
