import React from 'react';
import "./card.css"

const Card = () => {
  return (
    <div id="main">
    <div className='box'>
    <div id='square' className='shape'>square</div>
    
    <div id="diamond" className='shape'>diamond</div>
    </div>
    <div id="circle" className='shape'>circle</div>
    
    </div>
  );
};

export default Card;