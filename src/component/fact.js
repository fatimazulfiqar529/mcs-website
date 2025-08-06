import React from 'react';
import './fact.css';
function Fact(){
    return(
        <div className='contain mt-5 pt-3'>
            <h1 id="fact" className='text-center'>MCS Academica Facts & Figures</h1>
            <p id="horizontal"></p>
            <div className='container mt-3 pt-3'>
           <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <ul className="navbar-nav d-flex justify-content-evenly w-100">
                <li className="nav-item">
              <a id="figure" className="nav-link" href="#">
               981<br/><span id="bold"> STUDENTS</span>
              
              </a>
              </li>
                       <li className="nav-item">
              <a id="figure"  className="nav-link" href="#">
               4316<br/>
               <span id="bold">MCS GRADUATES</span>
              </a>
              </li>
                         <li className="nav-item">
              <a id="figure" className="nav-link" href="#">
               91<br/><span id="bold">FACULTY MEMBERS</span>
              </a>
              </li>
          </ul>
        </div>
      </nav>
      </div>
                  <p className="mt-5" id="horizontal"></p>



</div>
    );
}
export default Fact;