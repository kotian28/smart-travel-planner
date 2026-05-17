import {
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black py-10 px-6 border-t border-white/10">
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            SmartTrip
          </h1>

          <p className="mt-3 text-gray-400">
            Explore the world smarter.
          </p>
        </div>

        <div className="flex gap-6 text-2xl mt-6 md:mt-0">
          <FaInstagram className="hover:text-cyan-400 cursor-pointer transition" />
          <FaTwitter className="hover:text-cyan-400 cursor-pointer transition" />
          <FaLinkedin className="hover:text-cyan-400 cursor-pointer transition" />
        </div>

      </div>

    </footer>
  );
}

export default Footer;