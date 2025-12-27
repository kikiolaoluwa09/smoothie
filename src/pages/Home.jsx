import supabase from "../config/supabaseClient";
import { useState, useEffect } from "react";

import SmoothieCard from "../Components/SmoothieCard";

const Home = () => {
  const [fetchError, setFetchError] = useState(null);
  const [smoothies, setSmoothies] = useState(null);
  const [orderBy, setOrderBy] = useState("created_at");

  const handleDelete = (id) => {
    setSmoothies((prevSmoothies) => {
      return prevSmoothies.filter((sm) => sm.id !== id);
    });
  };

  useEffect(() => {
    const fetchSmoothies = async () => {
      const { data, error } = await supabase
        .from("smoothies")
        .select()
        .order(orderBy, { ascending: false });

      if (error) {
        setFetchError(error.message);
        setSmoothies(null);
        // console.log(error);
      }
      if (data) {
        setSmoothies(data);
        setFetchError(null);
      }
    };
    fetchSmoothies();
  }, [orderBy]);

  return (
    <div className="page home">
      <h2>Home</h2>
      {/* order by button */}

      <div className="order-by">
        <p>Order by:</p>
        <button onClick={() => setOrderBy("created_at")}>Time Created</button>
        <button onClick={() => setOrderBy("title")}>Title</button>
        <button onClick={() => setOrderBy("rating")}>Rating</button>
        {orderBy}
      </div>
      {fetchError && <p>{fetchError}</p>}
      {smoothies && (
        <div className="smoothies">
          {smoothies.map((smoothie) => (
            <div className="smoothie-grid">
              <SmoothieCard
                key={smoothie.id}
                smoothie={smoothie}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
