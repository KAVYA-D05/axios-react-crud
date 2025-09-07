import React, { useEffect, useState } from 'react'

function Album() {
    const [album,setAlbum]=useState([]);
     useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/photos')
        .then((response)=>response.json())
        .then((data)=>setAlbum(data))
},[])
  return (
<table className="table">
   <thead>
    <tr>
        <th>AlbumID</th>
        <th>Id</th>
        <th>Title</th>
        <th>URL</th>
        <th>ThumbnailUrl</th>
    </tr>
   </thead>
   <tbody>
    {album.map((albums)=>
    <tr key={albums.id}>
        <td>{albums.albumId}</td>
        <td>{albums.id}</td>
        <td>{albums.title}</td>
        <td>{albums.url}</td>
        <td>{albums.thumbnailUrl}</td>
    </tr>
    )
    }
   </tbody>
</table>
  )
}

export default Album
