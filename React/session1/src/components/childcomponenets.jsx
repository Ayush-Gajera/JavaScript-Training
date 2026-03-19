import { useContext } from "react";
import {UserContext} from "./UserContext";

function ChildComponent(){
    const { user, setUser } = useContext(UserContext);
    return (
        <>
        <h3>{user}</h3>
        <button onClick={()=>setUser(user=="Guest"?"Ayush":"Guest")}>Change</button>
        </>
    )
}
export default ChildComponent;