
import entrance from "../assets/skyline-penthouse-entrance.jpg";
import living from "../assets/skyline-penthouse-living.jpg";
import kitchen from "../assets/skyline-penthouse-kitchen.jpg";
import bedroom from "../assets/skyline-penthouse-bedroom.jpg";

const skylinePenthouse = {
  id: "skyline-penthouse",
  name: "Skyline Penthouse",
  type: "LUXURY PENTHOUSE",
  location: "PUNE, MAHARASHTRA",
  price: "₹8.5 Cr",

  scenes: [
    {
      id: "entrance",
      name: "Private Entrance",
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
      name: "Grand Living Room",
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
      name: "Designer Kitchen",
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

export default skylinePenthouse;
