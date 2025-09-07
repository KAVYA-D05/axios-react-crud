import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Post from './components/Post';
import Album from './components/Album';
import Comments from './components/Comments';
import Todos from './components/Todos';
import Database from './components/Users';
function App() {
  return (
    <div>
     
   <Database/> 
      <h1>Posts List</h1>
     <Post/>
    {/* <h2>Album List</h2>
     <Album/>
     <h1>Comments</h1>
     <Comments/> 
     <h2>todos</h2>
     <Todos/> */}
    </div>
  )
}

export default App
