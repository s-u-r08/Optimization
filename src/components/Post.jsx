import React from 'react'
import {useState,useEffect} from 'react'

// Lazy Loading
const Post = () => {
  const [posts,setPosts]=useState([])
  useEffect(()=>{
  const fetchPosts=async()=>{
  const response=await fetch('https://jsonplaceholder.typicode.com/posts')
  const data=await response.json()
  setPosts(data)
  }
  fetchPosts()
  },[])
  return (
    <div>
     {
      posts.map((post)=>{
        <li key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </li>
      })
     }
    </div>
  )
}

export default Post