import React from 'react'

export const Card = (props) => {
  return (
     <div className="card">
        <div className="top">
          <img src={props.image}></img>
          <button>Save</button>
        </div>
        <div className="center">
          <h3>{props.companyName}<span> {props.days}</span></h3>
          <h2>{props.position}</h2>
          <div className="subcenter">
            <h4>Part-time</h4>
            <h4>Senior-Level</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.pay}
            </h3>
            <p>{props.location}</p>
            </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}
