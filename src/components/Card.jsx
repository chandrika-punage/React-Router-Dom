import React from 'react'


const Card = (props) => {

    // console.log(props.age)
    return (
        <div>
            <div className="card">
                <h1>{props.user} {props.age}</h1>
                <h1>Hello World!!!</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit facilis delectus et quod ad quidem, labore fuga magnam architecto nihil quasi cumque earum quae unde exercitationem atque recusandae cum quisquam.</p>
            </div>
        </div>
    )
}

export default Card;