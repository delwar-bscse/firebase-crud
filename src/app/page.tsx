/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [names, setNames] = useState<any[]>([]);
  const [name, setName] = useState("");

  const handleAdd = async () => {
    console.log("Adding name:", name);
    setName("");
  }

  const handleDelete = async (name: string) => {
    console.log("Deleting name:", name);
  }

  const handleEdit = async (name: string) => {
    const newName = prompt("Enter new name:", name);
    console.log("Editing name:", name, "to", newName);
  }

  const fetchNames = async () => {
    console.log("Fetching names...");
    setNames(["John", "Jane", "Bob"]);
  }

  useEffect(()=>{
    fetchNames();
  },[]);

  return (
    <div className="bg-white">
      <div>
        <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div>
        <ul>
          {names.map((name, index) => (
            <li key={index} className="flex justify-between">
              <span className="flex-1">{name}</span>
              <span>
                <span className="text-yellow-500" onClick={()=>handleDelete(name)}>E</span>
                <span className="text-red-500" onClick={()=>handleEdit(name)}>D</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
