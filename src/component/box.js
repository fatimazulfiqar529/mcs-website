import React from 'react';
import './box.css';
import quershi from '../assests/images/quershi.png';
import comm from '../assests/images/comm.png';

function Box(){
    return(
<div class="box mt-5 ms-3 ps-3">
    <div class="info d-flex justify-content-evenly gap-5">
    <div id="box1" className='pb-2'>
        <img className='mt-3 ms-3 mb-3 me-3 d-block' src={quershi}/>
        <h1 id="text" className='ms-3'>Welcome To MCS</h1>
        <p id="desc" className='ms-3 me-4'>The Military College of Signals (MCS), a co-educational and constituent Campus of National University of Sciences and Technology NUST, is dedicated to advancing knowledge and educating students in science, and technology. The college has come a long way in the history. The spirit of the institution has not changed over these years. Here the fundamental purpose is to challenge students to realize their highest potential. The college provides an environment where intellect and art, character and resilience are nurtured and cherished. Our students become excellent writers and communicators. They are able to reason critically in the world of Engineering, Mathematics, Business and Science with the ability to reach out to all types of learners. We aim to produce graduates who respond with understanding and compassion to the complexity of the human conditions.​</p>
   <button id="detail" className='ms-3 mb-3'
   onClick={()=>window.location.href="https://mcs.nust.edu.pk/about-us/"}>View Details</button>
    </div>
       <div id="box2" className='pb-5'>
        <div className='d-flex gap-3'>
            <div className='d-flex flex-column'>
        <img className='mt-3 ms-3 mb-3 d-block' src={comm}/>
        <h3 id="text" className='ms-3'>Engr Sajjad Haider Khan</h3>
        </div>
        <div className='d-flex flex-column'>
        <h1  id="text" className='ms-3 mt-3'>COMMANDANT MESSAGE</h1>
            <p id="desc">MCS is one of the oldest and is amongst the distinguished institutions gifted with rich history and traditions; dating back to the very year of independence. MCS remained affiliated with UET Lahore from 1977 to 1991 and has the honour of being the first constituent college of NUST. Apart from being the centre of excellence for Pakistan Army in the fields of Communication Technology, Information Assurance, Cyber Security and Cryptography; MCS epitomizes itself as the forerunner in modern educational trends with one of the highest undergraduate, postgraduate and doctoral success rates.</p>
</div>

        </div>
           <button id="detail" className='ms-3 mt-5  mb-5' onClick={()=>
           window.location.href="https://mcs.nust.edu.pk/about-us/commandant-message/"

           }>View Details</button>

    </div>
    </div>
</div>
    );
}
export default Box;