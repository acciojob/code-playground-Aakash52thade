import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Women from "./Women";
import Item from "./Item";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="women" element={<Women />}>
          <Route path=":item" element={<Item />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

