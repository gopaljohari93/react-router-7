import React from "react";
import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Page Not Found</h1>
      <div>
        <Link to={"/"}>Got to Home Page</Link>
      </div>
      <img
        style={{ width: "60%" }}
        src="https://img.freepik.com/premium-vector/error-404-concept-design-landing-page_59126-92.jpg"
        alt="page not found"
      />
    </div>
  );
};

export default PageNotFound;
