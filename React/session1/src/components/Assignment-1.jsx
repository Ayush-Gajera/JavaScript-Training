import { useState } from "react";
function Assignment1() {
  const [age, setAge] = useState(0);
  const [name, setName] = useState("");

  return (
    <>
      <h3>Question 1</h3>
      <p>
        1. **useState** Add a new component that has two pieces of
        state:`name` (string) and`age`(number). Render them and add buttons
        to increment age and update name from an input.
      </p>
      <label htmlFor="">Age</label>
      <button onClick={() => setAge((prev) => prev + 1)}>+</button>
      <span >{age}</span>
      <button onClick={() => setAge((prev) =>(prev>0)?prev-1:0)}>-</button>
      <br />
      <label htmlFor="">Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div>{name}</div>
    </>
  );
}

export default Assignment1;
