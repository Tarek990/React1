import React, { useState } from "react";
 // ده ملف الـCSS اللي فيه نفس التنسيقات بتاعتك

const Home = () => {
  const skills = [
    { name: "HTML5", percent: "100%" },
    { name: "CSS3", percent: "94%" },
    { name: "JavaScript", percent: "92%" },
    { name: "React", percent: "88%" },
    { name: "Bootstrap", percent: "98%" },
    { name: "web responsive", percent: "90%" },
    
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;

  const moveRight = () => {
    if (currentIndex < skills.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const moveLeft = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="div-skills">
      <div className="title-skills">
        <h2>My Skills</h2>
        <p>You Can See My Skills Here</p>
      </div>

      <div className="slider-container">
        <button className="arrow " onClick={moveLeft}>
          &#10094;
        </button>

        <div className="skills-wrapper">
          <div
            className="my-skills"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              transition: "transform 0.5s ease",
            }}
          >
            {skills.map((skill, index) => (
              <div className="skills1" key={index}>
                <div className="precentage">
                  <p>{skill.percent}</p>
                </div>
                <p className="skillname">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        <button className="arrow" onClick={moveRight}>
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default Home;
