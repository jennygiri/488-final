import * as React from 'react';
import ResumeItem from './components/resume-item'
import { jobs, hobbies, schools } from "./data"
import HobbyItem from './components/hobby-item';
import SchoolItem from './components/school-item';


class App extends React.Component {
  render() {
    return (
      <>
        <div className="intro">
          <img src="./assets/intro-image.PNG"></img>
            <p className="intro-text">Hi!
                My name is Jennifer Giri, nice to meet you!
            </p>
            
        </div>
        <div className="nav">
            <a href="#intro" >
                <i className="fa-solid fa-house"></i>
            </a>
            <a href="#story" >
                My Story
            </a>
            <a href="#work">
                Experience
            </a>
            <a href="#school">
                Education
            </a>
            <a href="#hobbies">
                 Hobbies
            </a>    
            <a href="#Library-specific">
                 LIS Interests
            </a>    
        </div>
        <div className="content">
          <div id="story">
              <h1>My Story</h1>
              <p>I’m excited to be pursuing my Master’s degree in Library Science at Simmons University, where I’m building on my passion for books 
                and fostering connections through literature. I recently made a drastic life and career change and moved to Boston to pursue 
                librarianship after working as a Software Engineer for the bulk of my professional career.  While I sometimes miss the problem-solving
                and puzzle-like nature of coding, I find that it does give me a strong foundation for any technological challenge I might 
                face in my new roles.  I'm currently working as a student worker at the Simmon's University library, and as a retail associate 
                at my local board game store.  </p>
          </div>
          <div>

         
          <h1>Job Experience</h1>
          <div  id="work">

              {jobs.map(job => (
                <ResumeItem employer={job.employer} title={job.title} timeframe={job.timeframe} responsibilities={job.responsibilities}/>
              ))}
          </div>
           </div>
          <div id="school">

            <h1>Education</h1>
          <div className="school" >
            {schools.map(school=>(
              <SchoolItem name={school.name} icon={school.icon} graduationYear={school.graduationYear} notes={school.notes} degree={school.degree}/>
            ))}
          </div>
          </div>
          <div id="hobbies">

            <h1> Hobbies </h1>
          <div className="hobbies" >
            {hobbies.map(hobby => (
              <HobbyItem name={hobby.name} description={hobby.description} link={hobby.link} image={hobby.image}/>
            ))}
          </div>
          </div>
          <div className="library-specific-interests" id="Library-specific">
            <h1>Library Interests</h1>
            <p>
            I don't yet have an idea of exactly what type of job I'll want in the library field - I'm making sure to take a wide variety 
            of courses to expose myself to many sides of the field.  However, there are many things I know I really enjoy thus far!  I 
            really enjoyed a course I took that was all about classification/cataloging and have taken on some cataloging responsibilities
            at the university library.  I also had a lot of fun in a collections maintenance class I took where I learned all about books and 
            their construction in order to repair damage and prevent future damage.
            </p>

          </div>
        </div>
</>
    );
  }
}

export default App;

// <p>Keep scrolling to learn more about me, or hop to a section using the links below! </p>