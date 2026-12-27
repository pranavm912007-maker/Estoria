
import entrance from "../assets/azure-heights-entrance.jpg";
import garden from "../assets/azure-heights-garden.jpg";
import living from "../assets/azure-heights-living.jpg";
import kitchen from "../assets/azure-heights-kitchen.jpg";

const azureHeights = {
  id: "azure-heights",
  name: "Azure Heights",
  type: "MODERN VILLA",
  location: "LONAVALA, MAHARASHTRA",
  price: "₹6.2 Cr",

  scenes: [
    {
      id: "entrance",
      name: "Main Entrance",
      panorama: entrance,
      links: [
        {
          nodeId: "garden",
          position: { yaw: 0.5, pitch: 0 },
        },
      ],
    },
    {
      id: "garden",
      name: "Garden & Pool",
      panorama: garden,
      links: [
        {
          nodeId: "entrance",
          position: { yaw: 3.14, pitch: 0 },
        },
        {
          nodeId: "living",
          position: { yaw: 0.5, pitch: 0 },
        },
      ],
    },
    {
      id: "living",
      name: "Living Room",
      panorama: living,
      links: [
        {
          nodeId: "garden",
          position: { yaw: 3.14, pitch: 0 },
        },
        {
          nodeId: "kitchen",
          position: { yaw: 0.5, pitch: 0 },
        },
      ],
    },
    {
      id: "kitchen",
      name: "Kitchen",
      panorama: kitchen,
      links: [
        {
          nodeId: "living",
          position: { yaw: 3.14, pitch: 0 },
        },
      ],
    },
  ],
};

export default azureHeights;
