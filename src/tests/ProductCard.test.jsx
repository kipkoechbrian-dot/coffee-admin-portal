import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductCard from "../components/ProductCard";

test("renders product name", () => {
  const product = {
    id: 1,
    name: "Vanilla Bean",
    description: "Good coffee",
    origin: "Kenya",
    price: 10,
  };

  render(
    <ProductCard
      product={product}
      onUpdate={() => {}}
    />
  );

  expect(
    screen.getByText("Vanilla Bean")
  ).toBeTruthy();
});