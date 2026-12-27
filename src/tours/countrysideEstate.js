
import entrance from "../assets/countryside-estate-entrance.jpg";
import garden from "../assets/countryside-estate-garden.jpg";
import living from "../assets/countryside-estate-living.jpg";
import kitchen from "../assets/countryside-estate-kitchen.jpg";
import bedroom from "../assets/countryside-estate-bedroom.jpg";

const countrysideEstate = {
  id: "countryside-estate",
  name: "The Countryside Estate",
  type: "MODERN FARMHOUSE",
  location: "KARJAT, MAHARASHTRA",
  price: "₹3.6 Cr",

  scenes: [
    {
      id: "entrance",
      name: "Estate Entrance",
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
      name: "Garden & Patio",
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
      name: "Rustic Living Room",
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
        {
          nodeId: "bedroom",
          position: { yaw: -0.5, pitch: 0 },
        },
      ],
    },
    {
      id: "kitchen",
      name: "Country Kitchen",
      panorama: kitchen,
      links: [
        {
          nodeId: "living",
          position: { yaw: 3.14, pitch: 0 },
        },
      ],
    },
    {
      id: "bedroom",
      name: "Master Bedroom",
      panorama: bedroom,
      links: [
        {
          nodeId: "living",
          position: { yaw: 3.14, pitch: 0 },
        },
      ],
    },
  ],
};

export default countrysideEstate;
