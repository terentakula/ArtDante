import { FaBehance } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <section className="panel min-h-screen relative snap-start py-20">
      <div className="flex flex-wrap items-center gap-20 justify-center px-10 sm:px-20 lg:px-60 py-32">
        <p className="text-4xl w-96 text-center lg:text-left">
          Let's mix our skills with your ideas and create somthing beautiful
        </p>
        <button className="glass-btn size-48 rounded-full text-lg relative ">
          <div className="shape-cercle size-48 absolute top-0 left-0"></div>
          Start a project
        </button>
      </div>
      <div className="text-xl px-10 gap-2 lg:px-60 py-20 flex flex-wrap items-center justify-between">
        <div className="space-y-2">
          <p className="opacity-60">Phone Number</p>
          <p>+ 380 73 0236</p>
        </div>
        <div className="space-y-2">
          <p className="opacity-60">Email</p>
          <p>infoDante@gmail.com</p>
        </div>
        <div className="space-y-2">
          <p className="opacity-60">Social media</p>
          <div className="flex gap-8">
            <FaBehance className="hover:text-orange-500" />
            <FaFacebookF className="hover:text-orange-500" />
            <FaInstagram className="hover:text-orange-500" />
          </div>
        </div>
      </div>
      <footer className="px-20 lg:px-60 gap-2 py-10 opacity-50 flex flex-wrap items-center justify-between">
        <div className="text-lg">&copy;2024 All rights reseerved</div>
        <div className="flex items-center gap-8">
          <p>Eng</p>
          <div className="w-20  h-[1px] bg-white/50"></div>
          <p>Ar</p>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
