import React from "react";

import { useParams } from "react-router-dom";

function Item() {
  const { item } = useParams();
  return <h3>{item}</h3>;
}

export default Item;