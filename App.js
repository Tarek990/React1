import React from "react";
import Header from "./component/Header";
import Home from "./component/Home";
import Skills from "./component/Skills";
import Project from "./component/project";
import Footer from "./component/footer";


function App() {
  return (
    <>
      <Header />
      <div id="home">
        <Home />
      </div>

      <div id="skills">
        <Skills />
      </div>

      <div id="projects">
        <Project />
      </div>
      <div id="Footer">
        <Footer />
      </div>
    </>
  );
}

export default App;
