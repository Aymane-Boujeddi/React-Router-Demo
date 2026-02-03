import { useLoaderData } from "react-router";

function Home() {
  const {records} = useLoaderData();
  return (

    <div>
      <p>{records.title}</p>
      <h1>Home Page</h1>
      <p>Welcome to the home page!</p>
    </div>
  );
}

export default Home;
