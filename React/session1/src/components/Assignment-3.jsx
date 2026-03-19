import { useState,useEffect } from "react";
function Assignment3(){
    const [user, setUser]=useState("");
    const [userId,setUserId]=useState(0);
    useEffect(()=>{
        let updateUser=true;
        const fetchData= async()=>{
            try {
              const response = await fetch(
                `https://dummyjson.com/users/${userId}`,
              );
              if (!response.ok) {
                throw new Error();
              }
              const data = await response.json();
              if (updateUser) setUser(data.firstName);
            } catch (err) {
              console.log(`${err}Data is not load`);
            }
        }
        fetchData();
        return()=>{
            updateUser=false;
        }
    },[userId])
    return (
      <>
        <h2>Question</h2>
        <p>
          Build a small “user by ID” viewer: one state for userId, one for user.
          Use useEffect to fetch when userId changes. Include cleanup so that if
          the request finishes after userId changed or the component unmounted,
          you don't call setUser.
        </p>
        <h2>Sollution</h2>
        <h3>Hey {user}</h3>
        <br />
        <label htmlFor="">Enter New User Id</label>
        <input type="text" onBlur={(e) => setUserId(e.target.value)} />
      </>
    );
}
export default Assignment3;
