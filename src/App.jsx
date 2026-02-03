import React from 'react'
import { RouterProvider } from "react-router-dom";
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { createBrowserRouter } from "react-router-dom";
import Layout from './Layout';
import Error from './components/Error';
function App() {
 
  const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    errorElement : <Error />,
    
    children: [
      { index: true, Component: Home , },
      { path: "about", Component: About },
      { path: "contact", 
        Component: Contact , 
        loader: async () => {
          // const req = await fetch('https://jsonplaceholder.typicode.com/todos/8000');
          // const records = await req.json();
          // if(!req.ok){
          //   throw new Response ("", {status : 404, statusText : "Not Folkjvnerlnund"})
          // }
          return { records : await fetch('https://jsonplaceholder.typicode.com/todos/8000').then(res => {

            // what if i have two types of error 404 and 403 what should i do then ?

            console.log(res);   
            if(res.status === 404){
              throw new Response ("", {status : res.status, statusText : "Not Found kjvnzevjn"})
            }else if(res.status === 403){
              throw new Response ("", {status : res.status, statusText : "Forbidden"})
            }

            //what if i have 500 error then what should i do then ?
            
            return res.json()
          })  };
        },

        

  },
      
     
    ],
  },
]);


  return (
    <RouterProvider router={router} />
  )
}

export default App



