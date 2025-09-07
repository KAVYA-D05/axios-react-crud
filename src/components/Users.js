import { Button } from 'react-bootstrap';
import { useEffect, useState } from 'react';
function  Database() {
  //create a state
  const [users,setUsers]=useState([]);

  //to add new data
  const[newName,setNewName]=useState("");
  const[newAge,setNewAge]=useState("");
  const[newCity,setnewCity]=useState("");
  // const[newCity,setNewCity]=useState("");
  // const[newStreet,setNewStreet]=useState("");

   
  //to Edit
  const[editingID,setEditingId]=useState(null);




  //create useEffect
  useEffect(()=>{
    fetch('http://localhost:3001/users')
    .then((response)=>response.json())
    .then((data)=>setUsers(data))
  },[])
  function addUser()
  {
   const name=newName.trim();//trim remove extra space in front and back
   const age=newAge.trim();
   const city=newCity.trim();
  // const city=newCity.trim();
  // const street=newStreet.trim();
   if(name && age && city /*&& city*/)
   {
    fetch('http://localhost:3001/users', 
        {
            method:"POST",
            body:JSON.stringify(
                {  name,age,city,/*address:{city, street} */}),
                headers:
                {
                    "Content-Type":"application/json;charset=utf-8"
                }
        }
    )
    .then((response)=>response.json())
    .then(data=>{setUsers([...users,data])
   alert("user added successfully!");
   setNewName("");
   setNewAge("");
   setnewCity("");
  //  setNewCity("");
  //  setNewStreet("");
}
)
   }
  }

  //fill form values to edit ID
  function startEdit(user)
  {
    setEditingId(user.id);
    setNewName(user.name||"");
    setNewAge(user.age||"");
    setnewCity(user.city||"");
  }


  //update(PUT)
  function updateUser()
  {
    const name=newName.trim();
    const age=newAge.trim();
    const city=newCity.trim();
    
    if(!editingID|| !name || !age|| !city)
      return ;

    fetch(`http://localhost:3001/users/${editingID}`,
      {
        method:"PUT",
        headers:
                { "Content-Type":"application/json;charset=utf-8" },
        body:JSON.stringify({name,age,city})
      })
      .then((response)=>response.json())
      .then((updated)=>{
        setUsers((prev)=> 
        prev.map((u)=>
        u.id===editingID?
        {
          ...u,
          name,
          age,
          city
        }
        : u
        )
      );
       alert("User Updated Succesfully!!");
      cancelEdit();
      }
    )
    .catch(()=>alert("update failed"));
  }
  
  
  //cancel edit mode
 function cancelEdit()
 {
  setEditingId(null);
  setNewName("");
  setNewAge("");
  setnewCity("");
 }

 //delete function
 function deleteUser(id){
if(!window.confirm("Do you want to delete?"))return;
fetch(`http://localhost:3001/users/${id}`, { method: "DELETE" })

.then(()=>{
  setUsers((prev)=>prev.filter((u)=>u.id!==id))
  alert("User Deleted successfully!")
}).catch(()=>alert("User delete failed"))
 }

  return (
  <table className="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>city</th>
        {/* <th>Address</th> */}
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {users.map((user)=>
      <tr key={user.id}>
      <td>{user.id}</td>
      <td>{user.name}</td>
      <td>{user.age}</td>
      <td>{user.city}</td>
     {/* <td>{user.address.city},{user.address.street}</td> */}
      <td>
      <Button variant='primary' onClick={()=> startEdit(user)}>Edit</Button>
      <Button variant='danger' onClick={()=>deleteUser(user.id)}>Delete</Button>
      </td>
      </tr>
      ) 
      }
    </tbody>
    <tfoot><tr>
        <td></td>
        <td><input type='text' placeholder='enter name' value={newName} onChange={(e)=>setNewName(e.target.value)}/></td>
        <td><input type='text' placeholder='enter age'value={newAge} onChange={(e)=>setNewAge(e.target.value)}/></td>
        <td><input type='text' placeholder='enter city name'value={newCity}onChange={(e)=>setnewCity(e.target.value)}/></td>
        {/* <td><input type='text' placeholder='enter city 'value={newCity}onChange={(e)=>setNewCity(e.target.value)}/>
        <input type='text' placeholder='enter street'value={newStreet}onChange={(e)=>setNewStreet(e.target.value)}/></td>  */}
       {/* <td><Button variant='success'onClick={addUser}>Add user</Button></td> */}

       <td>
        {editingID?
        (
          <>
          <Button variant='warning' onClick={updateUser}>Update User</Button>
          <Button variant='danger' onClick={cancelEdit}>Cancel</Button>
          </>
        ):
        (
          <Button variant='success'onClick={addUser}>Add user</Button> 
        )
        }
       </td>
       </tr>
    </tfoot>
  </table>
  );
}

export default Database;
