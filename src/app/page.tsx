/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase.config";

export default function Home() {
  const [names, setNames] = useState<any[]>([]);
  const [name, setName] = useState("");

  const handleAdd = async () => {
    console.log("Adding name:", name);
    await addDoc(collection(db, "names"), { name });
    fetchNames();
    setName("");
  }

  const handleDelete = async (id: string) => {
    console.log("Deleting name:", id);
    await deleteDoc(doc(db, "names", id));
    fetchNames();
  }

  const handleEdit = async (data: any) => {
    const newName = prompt("Enter new name:", data.name);
    console.log("Editing name:", data.name, "to", newName);
    if(newName){
      await updateDoc(doc(db, "names", data.id), { name: newName });
      fetchNames();
    }
  }

  const fetchNames = async () => {
    console.log("Fetching names...");
    const querySnapshot = await getDocs(collection(db, "names"));
    const namesList = querySnapshot.docs.map(doc => {
      return {
        id: doc.id,
        name: doc.data().name
      }
    });
    setNames(namesList);
  }

  useEffect(()=>{
    fetchNames();
  },[]);

  return (
    <div className="w-100 ">
      <div>
        <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className="border" />
        <button onClick={handleAdd} className="cursor-pointer">Add</button>
      </div>
      <div>
        <ul>
          {names.map((data) => (
            <li key={data.id} className="flex justify-between">
              <span className="flex-1">{data.name}</span>
              <span className="space-x-2">
                <span className="text-yellow-500 cursor-pointer" onClick={()=>handleEdit(data)}>E</span>
                <span className="text-red-500 cursor-pointer" onClick={()=>handleDelete(data.id)}>D</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
