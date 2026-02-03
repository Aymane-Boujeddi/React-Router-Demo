// import {  useRouteError , useAsyncError  } from "react-router";
import { isRouteErrorResponse } from "react-router";
import { useRouteError } from "react-router";


function Error() {
  const error = useRouteError();
  // const asyncEror = useAsyncError();
  // console.log(error);
  // console.log(isRouteErrorResponse(error));
  
    // console.log(errorRes);
  // console.log(asyncEror);

  // const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>{error.status} {error.statusText}</h1>
        <p>{error.data}</p>
      </div>
    );
  }
  return (
    <div>
      <h1>Server Error Page 500 kjbaekjbvekjb</h1>
      <p>Something went wrong!</p>
    </div>
  );
}

export default Error;