"use client";
import { useState } from "react";
export default function Home() {
  const [birthday, setBirthday] = useState(info);
  const clear = () => {
    setBirthday([]);
  };
  return (
    <div className="bg-pink-300 h-screen flex items-center justify-center font-mono">
      <div className="w-sm bg-white flex flex-col justify-center text-black p-5 gap-5 rounded-xl">
        <div className="pl-2 font-bold">{birthday.length} Birthdays Today</div>
        {birthday.map(({ id, img, name, age }) => (
          <Birthday key={id} name={name} age={age} img={img}></Birthday>
        ))}
        <div className=" flex items-center justify-center">
          <button onClick={clear} className="w-85 h-10 bg-pink-300 rounded-xl">
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}

const info = [
  {
    id: 1,
    name: "Munkhjin",
    age: "18 years old",
    img: "./badDesire.jpg",
  },
  {
    id: 2,
    name: "Tenger-Erdene",
    age: "18 years old",
    img: "./spiderman.jpg",
  },
  {
    id: 3,
    name: "Altan-Tsooj",
    age: "21 years old",
    img: "./spiderman.jpg",
  },
  {
    id: 4,
    name: "Danny",
    age: "18 years old",
    img: "./spiderman.jpg",
  },
];

const Birthday = ({ name, age, img }) => {
  return (
    <div className="flex gap-8">
      <img src={img} className="w-25 h-25 rounded-full" alt={name} />
      <div className="flex flex-col justify-center gap-3">
        <h1 className="font-bold text-xm">{name}</h1>
        <p className="text-sm">{age}</p>
      </div>
    </div>
  );
};
