import React from 'react';
import GeneralComponents from './GeneralComponents';
import { useState } from 'react';
function HomePage() {
  const [var1,function1]=useState(10)
  return (
    <div>
      <GeneralComponents returnObject={"Welcome to Home screen"} /  >

      <h1> the current value is :{var1}</h1>
      <button onClick={()=>function1(var1+1)}>press me to Incremt </button>

    </div>
  );
}

export default HomePage;