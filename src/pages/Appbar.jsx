import login from "../assets/image 2.png"
import logo from "../assets/image-1.png"

export default function Appbar() {

return (
  <>
    {/* Header Wrapper */}
    <div className="relative w-full h-20 bg-gradient-to-r from-black via-gray-900 to-black 
      shadow-xl border-b border-white/20 backdrop-blur-md flex items-center px-8 
      justify-between">
      
      {/* Left Logo + Brand */}
      <div className="flex items-center gap-4">
        <img
          src={logo}
          alt="logo"
          className="w-14 h-14 rounded-full object-cover border-2 border-cyan-400 shadow-lg hover:scale-105 transition-transform duration-300"
        />
        <p className="text-3xl font-extrabold tracking-wide font-serif 
          bg-gradient-to-r from-cyan-300 via-teal-400 to-green-400 
          bg-clip-text text-transparent drop-shadow-lg hover:tracking-wider transition-all duration-300">
          CRICTOSE
        </p>
      </div>

      {/* Right Section (Login) */}
      <div className="flex items-center gap-4 cursor-pointer group">
        <p className="text-2xl font-semibold text-cyan-300 group-hover:text-white 
          transition-colors duration-300 font-serif">
          Login
        </p>
        <img
          src={login}
          alt="login"
          className="w-10 h-10 rounded-full object-cover border-2 border-cyan-400 shadow-md 
          group-hover:scale-110 transition-transform duration-300"
        />
      </div>
    </div>
  </>
);
}