import React, { useEffect, useState } from 'react'

function Post() {
    const [post,setPost]=useState([]);
     useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=>response.json())
        .then((data)=>setPost(data))
},[])
  return (
<table className="table">
   <thead>
    <tr>
        <th>UserId</th>
        <th>Id</th>
        <th>Title</th>
        <th>Body</th>
    </tr>
   </thead>
   <tbody>
    {post.map((posts)=>
    <tr key={posts.id}>
        <td>{posts.userId}</td>
        <td>{posts.id}</td>
        <td>{posts.title}</td>
        <td>{posts.body}</td>
    </tr>
    )
    }
   </tbody>
</table>
  )
}

export default Post
