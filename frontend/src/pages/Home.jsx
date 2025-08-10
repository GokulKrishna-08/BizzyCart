import React from "react";
import ItemList from "../components/ItemList.jsx";

export default function Home() {
  return (
    <div>
      <h2>Welcome to BizzyCart</h2>
      <p>Your one-stop shop for all your needs!</p>
      <ItemList />
    </div>
  );
}
