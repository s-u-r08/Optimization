import { lazy, Suspense, useState } from 'react'
import UseMemo from './components/UseMemo'
import WithMemo from './components/WithMemo'
import Parent from './components/Parent'
import ParentComponent from './components/ParentComponent'
import Debounce from './components/Debounce'
import UseCallback from './components/UseCallback'
const Post = lazy(() => import('./components/Post'));

function App() {
 const [showPost,setShowPost]=useState(false)

  return (
    <>
     <UseMemo/>
     <WithMemo/>
     <Parent/>
     <ParentComponent/>
      <Debounce/>
      <UseCallback/>
      
   

     <button onClick={()=>setShowPost(true)}>Show Posts</button>
     
        {showPost && (
        <Suspense fallback={<p>Loading text...</p>}>
          <Post />
        </Suspense>
     
      )}
    </>
  )
}

export default App
