import React from 'react';
import'./nav.css';
import nust from '../assests/images/nust.png';
import mcs from '../assests/images/mcs.png';
import face from '../assests/images/face.png';
import insta from '../assests/images/insta.png';
import twitter from '../assests/images/twitter.png';
import linkden from '../assests/images/linkden.png';


function Nav(){
    return(
        <div class="items">
 <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <ul className="navbar-nav d-flex justify-content-start w-100">
            <li className="nav-item">
              <a className="nav-link" href="#">
                <img id="image" src={nust}></img>
              </a>
              </li>
                  <li className="nav-item">
              <a  className="nav-link" href="#"><span id="line" class="bg-white d-inline-block"></span>

           </a>
              </li>
                <li className="nav-item">
              <a className="nav-link" href="#">
                <img id="image" src={mcs}></img>
              </a>
              </li>
                    <li className="nav-item">
              <a id="head" className="nav-link" href="#">
                <span id="Nust">Nust</span><br/>Military College<br/>of Signals
              </a>
              </li>
              <ul className="navbar-nav d-flex justify-content-end w-100">
                       <li className="nav-item">
              <a className="nav-link" href="#">
Faculty              </a>
              </li>
                                     <li className="nav-item">
              <a className="nav-link" href="#">
Collaboration             </a>
              </li>
                                     <li className="nav-item">
              <a className="nav-link" href="#">
Research            </a>
              </li>
                                     <li className="nav-item">
              <a className="nav-link" href="#">
Workshops             </a>
              </li>
                                     <li className="nav-item">
              <a className="nav-link" href="#">
Student Notice Board             </a>
              </li>
                                     <li className="nav-item mt-2">
<form id="btn">
    <input id="input" type='text' placeholder='Search in Nust'></input>
   <button id="butt">
    <i className='fas fa-search'>
        </i></button>
    </form>              </li>
              </ul>
          

          </ul>
        </div>
      </nav>
       <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <ul className="navbar-nav d-flex justify-content-evenly w-100">
            <li className="nav-item">
              <a className="nav-link" id="first" href='#'>About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" id="second" href='#'>News</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" id="fourth" href='#'>Events</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" id="five" href='#'>Academic Programmes</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" id="six" href='#' >Department</a>
</li>
            <li className="nav-item">
              <a className="nav-link" id="six" href='#' >Downloads</a>
</li>
            <li className="nav-item">
              <a className="nav-link" id="six" href='#' >Faculty</a>
</li>
            <li className="nav-item">
              <a className="nav-link" id="six" href='#' >Gallery</a>
</li>
            <li className="nav-item">
              <a className="nav-link" id="six" href='#' >Contact Us</a>
</li>
          <li className="nav-item">
              <a className="nav-link" href='#'>
                <div class="dropdown" id="third">
  <button id="drop" type="button" class="btn dropdown-toggle" data-bs-toggle="dropdown">
      <img src="https://flagcdn.com/w40/gb.png"/>
English
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">
      <img src="https://flagcdn.com/w40/pk.png" alt="UK Flag"/> Urdu</a></li>
    <li><a class="dropdown-item" href="#">
       <img src="https://flagcdn.com/w40/cn.png" alt="UK Flag"/>Chinese</a></li>
    <li><a class="dropdown-item" href="#">  <img src="https://flagcdn.com/w40/ru.png" alt="UK Flag"/>Russia
      </a></li>



  </ul>
</div>
              </a>
            </li>
           
            
          </ul>
        </div>
      </nav>
      <div className='d-flex justify-content-end'>
    <div class="dropdown mt-5 ps-5" id="third">
  <button id="but" type="button"  data-bs-toggle="dropdown">
  <i id="share" class="fas fa-share-alt text-center mt-3 pe-3"></i>
  </button>
  
  <ul class="dropdown-menu">
    <div className='d-flex flex-column gap-3'>
    <li><a class="cdropdown-item" href="#">
      <img id="face" src={face}/></a></li>
    <li><a class=" cdropdown-item" href="#">
       <img id="insta" src={insta}/></a></li>
    <li><a class="cdropdown-item" href="#">  <img id="twitter" src={twitter}/>
      </a></li>
       <li><a class="cdropdown-item" href="#">  <img id="linkden" src={linkden}/>
      </a></li>
</div>


  </ul>
</div>
  
  
</div>
  
  </div>
 

    );
}
export default Nav;