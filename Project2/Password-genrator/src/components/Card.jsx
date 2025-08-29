import React, { useState } from "react";

const Card = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Select Size ▾");
  const [password, setPassword] = useState("");

  // Function to generate random password
  const generatePassword = (length) => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSelect = (num) => {
    setSelected(`Size: ${num}`);
    setOpen(false);
    setPassword(generatePassword(num)); // generate password of selected size
  };

  return (
    <div className="flex items-center justify-center h-screen bg-blue-200">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Random Password Generator
        </h1>

        {/* Dropdown */}
        <div className="relative mb-6">
          <div
            className="bg-gray-100 p-3 rounded-lg shadow cursor-pointer text-center"
            onClick={() => setOpen(!open)}
          >
            {selected}
          </div>

          {open && (
            <ul className="absolute mt-2 w-full bg-white border rounded-lg shadow-lg list-none p-2 z-10">
              {[4,6, 8, 10, 12, 16,18].map((num) => (
                <li
                  key={num}
                  className="p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleSelect(num)}
                >
                  {num}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Show password */}
        {password && (
          <div className="bg-gray-100 p-3 rounded-lg text-center font-mono">
            {password}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
