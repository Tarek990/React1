import React, { useState } from "react";
// import "./Project.css";

const Project = () => {
  const [activeSection, setActiveSection] = useState(1);
  const [fade, setFade] = useState(false);

  const handleClick = (section) => {
    if (section === activeSection) return; 
    setFade(true); 
    setTimeout(() => {
      setActiveSection(section);
      setFade(false); 
    }, 300); 
  };

  return (
    <div className="container2">
     <div className="title">
       <h2>My Projects</h2>
      <p>My name is Tarek, I live in Mansoura. Here are some of my projects:</p>

     </div>
      
      <div className="sections">
        <button onClick={() => handleClick(1)}>1st Section</button>
        <button onClick={() => handleClick(2)}>2nd Section</button>
        <button onClick={() => handleClick(3)}>3rd Section</button>
      </div>

      
      <div className={`content ${fade ? "fade-out" : "fade-in"}`}>
        {activeSection === 1 && (
          <div className="projects">
            <div className="div-content"></div>
            <div className="div-content div-content2"></div>
            <div className="div-content div-content3"></div>
            <div className="div-content div-content4"></div>
            <div className="div-content div-content5"></div>
            <div className="div-content div-content6"></div>
          </div>
        )}

        {activeSection === 2 && (
          <div className="div2-content">
            <div className="img-div2">

            </div>
            
            <div className="form">
              <h2>Get in Touch</h2>
              <div>
                <input type="text" placeholder="First Name"/>
                <input type="text" placeholder="Last Name"/>
              </div>
              <div>
                <input type="email" placeholder="Email Address"/>
                <input type="text" placeholder="Phone NO."/>
              </div>
              <div>
                <textarea placeholder="Message" className="area"/>
              </div>
              <div>
                <button className="btn-form">Send</button>
              </div>
            </div>
          </div>
        )}

        {activeSection === 3 && (
          <div>
            <div className="div2-content">
            <div className="img-div3">

            </div>
            
            <div className="form">
              <h2>Sign up</h2>
              <div>
                <input type="text" placeholder="First Name"/>
                <input type="text" placeholder="Last Name"/>
              </div>
              <div>
                <input type="email" placeholder="Email Address"/>
                <input type="number" placeholder="Phone NO."/>
              </div>
              <div>
                <textarea placeholder="Message" className="area"/>
              </div>
              <div>
                <button className="btn-form">sign up</button>
              </div>
            </div>
          </div>
          </div>
        )}
        
      </div>
        <div className="footer">
          <div className="p-footer">
            <p>See My Projects At Once & leave Here Your  E-mail Adress</p>
          </div>
          <div className="dv-footer">
           <input type="email" placeholder="Email Address"/>
           <button className="btn-footer">sign up</button>
          </div>
        </div>

        
    </div>
  );
};

export default Project;
