import React from 'react'
import { useRouteError,NavLink  } from 'react-router-dom';


const ErrorPage = () => {
    const error =  useRouteError();
  return (
    <div>
      <h1>Oops! An error ocured .</h1>
      {error && <p>{error.data}</p>}
      <NavLink to="/"><button>Go Back to Home</button></NavLink>
    </div>
  )
}

export default ErrorPage
