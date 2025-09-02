import login from "../assets/image 2.png"
import logo from "../assets/image-1.png"

export default function Appbar() {

return( <>
<div class="w-[1900.38px] h-[114px] absolute left-[-307.49px] top-[-1.11px] bg-black"></div>
  <p
    class="w-[180px] h-[57px] absolute left-[1330px] top-[31px] text-[43.32173538208008px] font-serif text-left text-[#0de4f3]"
  >
    Login
  </p>
  <img
    src={logo} alt=""
    class="w-[69px] h-[68px] absolute left-[300px] top-[22px] rounded-[190px] object-cover"
  />
  <p class="absolute left-[55px] color-[#64ECF1] top-[27px] text-[43.32173538208008px] font-serif text-left text-[#64ecf1]">
    CRICTOSE
  </p>
  <img
    src={login} alt=""
    class="w-[47px] h-[47px] absolute left-[1450px] top-10 rounded-[245px] object-cover"
  />
   </> )}