
import React, { useState } from "react";

function Menu() {
  const [category, setCategory] = useState("All");

  const foods = [
    {
      name: "Special Pizza",
      price: "$12",
      category: "Pizza",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop"
    },
    {
      name: "Cheese Burger",
      price: "$10",
      category: "Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&auto=format&fit=crop"
    },
    {
      name: "Creamy Pasta",
      price: "$14",
      category: "Pasta",
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700&auto=format&fit=crop"
    },
    {
      name: "Margherita Pizza",
      price: "$11",
      category: "Pizza",
      image:
        "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700&auto=format&fit=crop"
    },
   {
  name: "Chicken Burger",
  price: "$13",
  category: "Burger",
  image:
    "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700&auto=format&fit=crop"
},
    {
      name: "Italian Pasta",
      price: "$15",
      category: "Pasta",
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700&auto=format&fit=crop"
    }
  ];

  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter((food) => food.category === category);

  return (
    <section className="container py-5 text-center">

      <p className="gold-text">OUR MENU</p>

      <h1>Explore Our Delicious Food</h1>

      <div className="my-4">
        {["All", "Pizza", "Burger", "Pasta"].map((item) => (
          <button
            key={item}
            className={`btn mx-2 mb-2 ${
              category === item
                ? "gold-btn"
                : "btn-outline-dark"
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="row g-4">

        {filteredFoods.map((food, index) => (
          <div className="col-lg-4 col-md-6" key={index}>

            <div className="food-card h-100 shadow-sm">

              <img
                src={food.image}
                alt={food.name}
                className="img-fluid w-100"
                style={{
                  height: "250px",
                  objectFit: "cover"
                }}
                onError={(e) => {
                  e.target.src =
                    "https://placehold.co/700x450?text=Food+Image";
                }}
              />

              <div className="p-3">

                <h4>{food.name}</h4>

                <h5 className="price">
                  {food.price}
                </h5>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Menu;
