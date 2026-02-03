


import { useLoaderData } from "react-router-dom";
import { useNavigation } from "react-router-dom";







function Contact() {
  
   const {records} = useLoaderData();
   const navigate = useNavigation();
  //  console.log(navigate);
  //  console.log(JSON.stringify(records.title));
   if(navigate.state === "loading"){
    return <h1>Loading....</h1>
   }
   

  return (
    <div>
          <div>
      <h1>Todo</h1>
      <pre>{records.title}</pre>
    </div>

      <h1>Contact Page</h1>
      <p>Get in touch with us!</p>
    </div>
  );
}




export default Contact;