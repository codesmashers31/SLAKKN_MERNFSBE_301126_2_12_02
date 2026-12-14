import ProductListing from "../pages/ProductListing";

const ProductsDatas = () => {
  
    const products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 4999,
    inStock: true,
    deliveryDays: 10,
    rating: 4.5,
    image: "./images/1.png"
  },
  {
    id: 2,
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 8499,
    inStock: true,
    deliveryDays: 10,
    rating: 4.3,
    image: "./images/2.png"
  },
  {
    id: 3,
    name: "Mechanical Gaming Keyboard",
    category: "Accessories",
    price: 3299,
    inStock: true,
    deliveryDays: 10,
    rating: 4.7,
    image: "./images/3.png"
  },
  {
    id: 4,
    name: "Stainless Steel Water Bottle (1L)",
    category: "Home & Kitchen",
    price: 799,
    inStock: true,
    deliveryDays: 10,
    rating: 4.6,
    image: "./images/4.png"
  },
  {
    id: 5,
    name: "Smart Fitness Watch",
    category: "Wearables",
    price: 2999,
    inStock: false,
    deliveryDays: 10,
    rating: 4.2,
    image: "./images/5.png"
  },
  {
    id: 6,
    name: "Cotton Crew Neck T-Shirt",
    category: "Apparel",
    price: 599,
    inStock: true,
    deliveryDays: 10,
    rating: 4.1,
    image: "./images/6.png"
  },
  {
    id: 7,
    name: "USB-C Fast Charging Power Bank (20000mAh)",
    category: "Electronics",
    price: 2199,
    inStock: true,
    deliveryDays: 10,
    rating: 4.4,
    image: "./images/7.png"
  },
  {
    id: 8,
    name: "Running Shoes",
    category: "Footwear",
    price: 3499,
    inStock: true,
    deliveryDays: 10,
    rating: 4.5,
    image: "./images/8.png"
  },
  {
    id: 9,
    name: "Ceramic Coffee Mug Set (Set of 2)",
    category: "Home & Kitchen",
    price: 649,
    inStock: true,
    deliveryDays: 10,
    rating: 4.8,
    image: "./images/9.png"
  },
  {
    id: 10,
    name: "Laptop Backpack (15.6 inch)",
    category: "Bags",
    price: 1499,
    inStock: true,
    deliveryDays: 10,
    rating: 4.4,
    image: "./images/10.png"
  }
];


  return (
    <>
      <ProductListing title = {"Product Listing"} brandname = {2000} productlist = {products}  />
    </>
  );
};

export default ProductsDatas;