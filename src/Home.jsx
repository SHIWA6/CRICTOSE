import React, { useState } from "react";
import Bar from "./component/navbar"


import hype from "./assets/image 3.png"
import scorecardLogo from "./assets/image 4.png"
import liveLogo from "./assets/image 5.png"

import Shower from "./component/Shower"
import { Link } from "react-router-dom";


import AUS from "./assets/Rectangle 5.png"
import ENG from "./assets/Rectangle 4.png"
import Appbar from "./pages/Appbar";




function Home() { 


  const [isLoading, setIsloading] = useState(false);
 const LIVE = () => {
  setIsloading(true);
  setTimeout(()=> {
    setIsloading(false);
    window.open("https://cricxbig.pages.dev/?id=fox", "_blank");
  }, 1000 );
    
  };




  return ( 
<div class="w-[1590px] h-[1024px] relative overflow-hidden">

<Bar/>
<div
    class="w-[1094px] h-[624px] absolute left-[316.02px] top-[258.02px] rounded-[25.05px] bg-[#d98484]"
  ></div>

<Appbar></Appbar>

  
  
  <div
    class="w-[1084px] h-[362px] absolute left-[322px] top-[374px] rounded-[49px] bg-[#f3a4a4]"
  ></div>
  <p
    class="w-[101px] h-[86px] absolute left-[816px] top-[512px] text-[87.07555389404297px] text-left text-black"
  >
    Vs
  </p>
  <img
    src={AUS} alt="flag"
    class="w-[472px] hover:translate-y-1 h-[298px] absolute left-[328px] top-[408px] rounded-[50px] object-cover"
  /><img
    src={ENG } alt="flag"
    class="w-[472px] h-[297px] hover:translate-y-1 absolute left-[928px] top-[408px] rounded-[50px] object-cover"
  />
  <p class="absolute left-[515px] top-[315px] text-[34.79378890991211px] text-left text-black">
    AUS VS ENG FIRST TEST VENUE - BRISBANE
  </p>
  <div
    class="w-[263px] h-[63px] absolute left-[435px] top-[771px] bg-[#f00] border border-black shadow-2xl"
  ></div>
  <button onClick={LIVE}
    class=" font-serif w-[102.65px] h-[37px] absolute left-[490px] top-[780px] text-[36.78656005859375px] text-left text-black"
  >
    LIVE
  </button> {isLoading && <Shower />}
  
   <Link to= "/Scorecard"><div class="w-[263px] h-[63px] absolute left-[754px] top-[771px] border border-black bg-[#f00]"></div>
  <p class="absolute left-[771px] top-[780px] text-[30.821170806884766px] text-left  text-black font-serif">
    SCORECARD
  </p> </Link>
  <div class="w-[263px] h-[63px] absolute left-[1075px] top-[771px] bg-[#f00] border border-black"></div>
  <Link to="/Hype"> <p
    class="w-24 font-serif absolute left-[1131px] top-[780px] text-[30.821170806884766px] text-left text-black"
  >
    HYPE
  </p></Link>
  <img
    src={hype} alt="hi"
    class="w-[50px] h-[52px] absolute left-[1224px] top-[777px] rounded-[160.5px] object-cover"
  /><img
    src={scorecardLogo} alt="ScorecardLogo"
    class="w-[49px] h-11 absolute left-[959px] top-[781px] rounded-[186px] object-cover"
  /><img
    src={liveLogo} alt="LiveLogo"
    class="w-[49px] h-[45px] absolute left-[616px] top-[780px] rounded-[224.5px] object-cover"
  />
  <div class="w-[1440px] h-[106px] absolute left-[272px] top-[113px] bg-[#492626]"></div>
  <p class="absolute left-[1078px] top-[141px] text-[39.71221160888672px] text-left text-[#070bfc]">
    RANKINGS
  </p>
  <p class="absolute left-[796px] top-36 text-[39.71221160888672px] text-left text-[#c3ff00]">
    SCHEDULE
  </p>
  <p class="absolute left-[544px] top-36 text-[39.71221160888672px] text-left text-[#f70000]">
    RESULTS
  </p>
  <p class="absolute left-[362px] top-36 text-[39.71221160888672px] text-left text-[#45911c]">
    LIVE
  </p>
</div>
   
  );
}

export default Home;

