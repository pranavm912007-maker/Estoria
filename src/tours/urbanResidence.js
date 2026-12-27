
import entrance from "../assets/urban-residence-entrance.jpg";
import living from "../assets/urban-residence-living.jpg";
import kitchen from "../assets/urban-residence-kitchen.jpg";
import bedroom from "../assets/urban-residence-bedroom.jpg";

const urbanResidence = {
  id: "urban-residence",
  name: "The Urban Residence",
  type: "PREMIUM APARTMENT",
  location: "MUMBAI, MAHARASHTRA",
  price: "₹2.1 Cr",

  scenes: [
    {
      id: "entrance",
      name: "Main Entrance",
      panorama: entrance,
      links: [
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
          nodeId: "entrance",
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
      name: "Kitchen",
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

export default urbanResidence;
