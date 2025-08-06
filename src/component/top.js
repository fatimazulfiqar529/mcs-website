import React from "react";
import zuha from '../assests/images/zuha.png';
import bench from '../assests/images/bench.png'
import './top.css';
function Top(){
    return(
        <div className="top mt-5 pt-5 ps-5 pb-5">
            <h1 className="text-center text-dark">MCS Top Stories / News</h1>
            <div className="d-flex justify-content-around">
            <div id="zuha" className="mt-5 pt-5">
                <p id="FATIMA" className="text-start ms-3">ACHIEVEMENTS<br/><span id="multi">COMPPEC 2025</span></p>
            </div>
             <div id="bench" className="mt-5 pt-5">
                <p id="key" className="text-start ms-3">KEY BENCHMARKS OF UG PROGRAMS</p>
            </div>
            </div>
            <div className="d-flex justify-content-center">
            <button id="news" className="mt-5" onClick={()=> window.location.href="https://mcs.nust.edu.pk/news/"}>More Stories</button>
</div>
        </div>
    );
}
export default Top;
