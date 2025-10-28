import React from "react";

const Home = () => {
  return (
    <div>
    <div className='themain'> 
      <div className="my-info">
        <h2>Welcome All in my portfolio</h2>
        <p>Hi! I'm Tarek Eltohamy </p>
        <p className="typing-text">Front end developer</p>
      </div>
      
      <div className='picthemain'>
        <img className="img-main" src="/programmer.png" alt="programmer" width={700} height={750}/>
      </div>

      
    </div>
      <p className="p-main">Let's Connect <span><i className="fa-solid fa-arrow-right arrow"></i></span></p>
    </div>
  );
}

export default Home;
