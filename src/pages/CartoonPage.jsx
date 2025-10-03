// pages/CartoonPage.jsx
import React from "react";
import { useParams } from "react-router-dom";
import cartoons from "../data/cartoons";

export default function CartoonPage() {
  const { id } = useParams();
  const cartoon = cartoons.find((c) => c.id === parseInt(id));

  if (!cartoon) return <p>Multik topilmadi</p>;

  return (
    <div>
      <h2>{cartoon.title}</h2>
      <img src={cartoon.image} alt={cartoon.title} />
      <p>{cartoon.description}</p>
      <video src={cartoon.trailer} controls />
    </div>
  );
}
