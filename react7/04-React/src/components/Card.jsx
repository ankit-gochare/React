import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
        <div className="card">
          <div className="">
            <div className="top">  
            <img src={props.logo} alt="" />
            <button>Save <Bookmark size={10} /> </button>
          </div>

          <div className="center">
            <h3>{props.company} <span>{props.date}</span></h3>
            <h2>{props.post}</h2>

            <div className="tag">
              <h4>{props.time}</h4>
              <h4>{props.level}</h4>
            </div>
          </div>

          </div>

            <div className="bottom">
            <div className="">
                <h3>{props.pay}</h3>
                <p>{props.location}</p>
            </div>

            <button>Apply now</button>
          </div>
        
        </div>
  )
}

export default Card