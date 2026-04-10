import { useEffect, useState } from "react";
import { getVehicles } from "../api/vehicleApi";

const Inventory = () => {
  const [vehicles, setVehicles] = useState<any[]>([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await getVehicles();
        setVehicles(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchVehicles();
  }, []);

  return (
    <div>
      <h1>Inventory</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {vehicles.map((car) => (
          <div key={car._id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img
              src={car.images?.[0]}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <h3>{car.title}</h3>
            <p>₦{car.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inventory;