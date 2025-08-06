import React from "react";
import './head.css';
import cse from '../assests/images/cse.png';
import ee from '../assests/images/ee.png';
import dean from '../assests/images/dean.png';

function Head(){
    return(
        <div class="head mt-5 ms-1 pe-1 pb-5">
            <h1 className="text-center">MCS Heads</h1>
<div class="ids d-flex gap-3">
<div class="card mt-5 ms-1">
    <div className="d-flex flex-row justify-content-start">
        <div className="d-flex flex-column justify-content-start">
    <div className="name">
        <p id="blue" className="mt-5 pt-5">HoD OF COMPUTER SOFTWARE DEPARTMENT</p>
        </div>
        <p>Dr.Usman Mehmood Malik </p>
  </div>
  <img src={cse}/>
  </div>
  <p id="email">Email:usman.malik@mcs.nust.edu.pk</p>
  <p id="email">Specialization:IOT</p>
   
</div>

<div class="card mt-5">
    <div className="d-flex flex-row justify-content-start">
        <div className="d-flex flex-column justify-content-start">
    <div className="name">
        <p id="blue" className="mt-5 pt-5">HoD OF ELECTRICAL ENGINEERING</p>
        </div>
        <p>Dr.Faisal Akram</p>
  </div>
  <img src={ee}/>
  </div>
  <p id="email" className="mt-5">Email:Faisal@mcs.nust.edu.pk</p>
  <p id="email">Specialization:Compressed Sensing 
    used in UWB Sensing</p>
   
</div>

<div class="card mt-5 me-1">
    <div className="d-flex flex-row justify-content-start">
        <div className="d-flex flex-column justify-content-start">
    <div className="name">
        <p id="blue" className="mt-5 pt-5">Dean</p>
        </div>
        <p>Dr.Adil Masood Siddiqui</p>
  </div>
  <img src={dean}/>
  </div>
  <p id="email">Email:dradil@mcs.nust.edu.pk</p>
  <p id="email">Specialization:Digital Image Processing
     </p>
   
</div>

</div>
        </div>
    );
}
export default Head;