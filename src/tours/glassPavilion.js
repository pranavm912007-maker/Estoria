
import entrance from "../assets/glass-pavilion.jpg";
import garden from "../assets/glass-pavilion-garden.jpg";
import living from "../assets/glass-pavilion-living.jpg";
import kitchen from "../assets/glass-pavilion-kitchen.jpg";
import bedroom from "../assets/glass-pavilion-bedroom.jpg";

const glassPavilion = {
  id: "glass-pavilion",
  name: "The Glass Pavilion",
  type: "LUXURY BUNGALOW",
  location: "PUNE, MAHARASHTRA",
  price: "₹4.8 Cr",

  scenes: [
    {
      id: "entrance",
      name: "Main Entrance",
      panorama: entrance,
      links: [
        { nodeId: "garden", position: { yaw: 0.5, pitch: 0 } },
      ],
    },
    {
      id: "garden",
      name: "Garden",
      panorama: garden,
      links: [
        { nodeId: "entrance", position: { yaw: 3.14, pitch: 0 } },
        { nodeId: "living", position: { yaw: 0.5, pitch: 0 } },
      ],
    },
    {
      id: "living",
      name: "Living Room",
      panorama: living,
      links: [
        { nodeId: "garden", position: { yaw: 3.14, pitch: 0 } },
        { nodeId: "kitchen", position: { yaw: 0.5, pitch: 0 } },
      ],
    },
    {
      id: "kitchen",
      name: "Kitchen",
      panorama: kitchen,
      links: [
        { nodeId: "living", position: { yaw: 3.14, pitch: 0 } },
        { nodeId: "bedroom", position: { yaw: 0.5, pitch: 0 } },
      ],
    },
    {
      id: "bedroom",
      name: "Bedroom",
      panorama: bedroom,
      links: [
        { nodeId: "kitchen", position: { yaw: 3.14, pitch: 0 } },
      ],
    },
  ],
};

export default glassPavilion;
