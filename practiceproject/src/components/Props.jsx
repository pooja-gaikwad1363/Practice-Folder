import React, { useState } from 'react'

export default function Props() {
let userObj={  //object pass
  name:"sandy Sawmi",
  age:30,
  email:"sandy@latest.com",
  city:"pune"
}


let collegeName=["IIT" ,"IIT", "DU","SIT"]   //Array pass


  return (
    <div>
      <User user={userObj} StudentCollege={collegeName} pooja={"pooja jadhav"} />
    </div>
  )
}


function User(props){
  let {name ,email,age,city}=props.user //object asscesing 
let [clg1, clg2, clg3, clg4] = props.StudentCollege;   //array asscesing

  return(
    <>
      <h1>{name}</h1>
      <h1>{email}</h1>
      <h1>{age}</h1>
      <h1>{city}</h1>
      <h2>{props.pooja} </h2>
 
     

      <div>
        <p>{clg3}</p>
      </div>
      </>
  )
}