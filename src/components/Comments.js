import React, { useEffect, useState } from 'react'

function Comments() {
    const [comments,setComments]=useState([]);
     
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/comments')
 .then((response)=>response.json())
 .then((data)=>setComments(data))
    },[])
  return (
 <table class="table">
 <thead>
    <tr>
        <th>PostId</th>
         <th>Id</th>
          <th>Name</th>
           <th>Email</th>
            <th>Body</th>
    </tr>
 </thead>
 <tbody>
    {comments.map((comment)=>
        <tr key={comment.id}>
        <td>{comment.postId}</td>
         <td>{comment.id}</td>
          <td>{comment.name}</td>
           <td>{comment.email}</td>
           <td>{comment.body}</td>
        </tr>
   
)}
 </tbody>
 </table>
  );
}

export default Comments
