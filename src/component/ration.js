import React from "react";
import './event.css';
function Ration(){
    return(
        <div class="event mt-5 pt-5 ps-5 pb-5">
             <h1 className="text-center text-dark">Events</h1>
            <div className="d-flex justify-content-around gap-5 ms-5 ps-5">
            <div id="balo">
                <p id="room" className="text-start ms-3">
MCS Literary Fest (MCSLF1.0)<br/>
April 22,2025 - 22, 2025</p>
            </div>
             <div id="ration">
                <p id="room" className="text-start ms-3">Ramazan Ration Drive (2025)<br/>Community Service Society
March 7,2025 - 7, 2025</p>
            </div>
            </div>
            <div className="d-flex justify-content-end">
            <a id="anchor"  onClick={()=> window.location.href="https://mcs.nust.edu.pk/events/"}>VIEW ALL EVENTS</a>
</div>
        </div>
    );
}
export default Ration;
