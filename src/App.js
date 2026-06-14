// Create a React web application that consumes the
// https://fakestoreapi.com/products?sort=asc API and displays a list of products in ascending
// order based on price. The application should also include a dropdown to allow the user to c
// hange the sorting of the products between ascending and descending. When
// the user changes the sorting order,
// the application should update the query parameter value
// and fetch the products with the new sorting order. to get data
// create custom hook useFetch which accept url as s param and returning
// data loading and error state also please write unit test for all pure functions,
// design all component with compound pattern.

import "./styles.css";
import ParentComponent from "./ParentComponent";

export default function App() {
  return (
    <div className="App">
      <ParentComponent />
    </div>
  );
}
