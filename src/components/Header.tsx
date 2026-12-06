import { Link } from "react-router-dom";
import SignUp from "./auth/SignUp";
import Login from "./auth/Login";
import UserMenu from "./auth/UserMenu";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const [session, setSession] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session: Session | null) => {
      console.log("Auth event:", event);
      console.log("Logged in user:", session?.user ?? "No user");
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (newSession) {
        setSignUpOpen(false);
        setLoginOpen(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <>
      {signUpOpen && (
        <SignUp
          onClose={() => setSignUpOpen(false)}
          onLoginClick={() => {
            setSignUpOpen(false);
            setLoginOpen(true);
          }}
        />
      )}
      {loginOpen && (
        <Login
          onClose={() => setLoginOpen(false)}
          onSignUpClick={() => {
            setLoginOpen(false);
            setSignUpOpen(true);
          }}
        />
      )}
      <header className=" h-27 fixed top-0 left-0 w-full z-50 border-b border-white/30 flex items-center md:justify-around justify-between px-12.5 md:px-0 ">
        <div className="absolute inset-0 bg-white/40 backdrop-blur-md -z-10" />
        <Link to="/" className="cursor-pointer">
          <img src="/logo_georgia2.png" alt="Home" className="w-20 h-22.5" />
        </Link>
        <div className="flex items-center justify-between">
          <nav className=" lg:gap-10 gap-7.5   hidden md:flex text-[15px] lg:text-[17px] font-medium text-black ">
            <Link
              to={"/"}
              className="hover:text-[#FA8B02] active:text-[#FA8B02]"
            >
              Home
            </Link>
            <Link
              to={"/about-us"}
              className="hover:text-[#FA8B02] active:text-[#FA8B02]"
            >
              About Us
            </Link>
            <Link
              to={"/tour-packages"}
              className="hover:text-[#FA8B02] active:text-[#FA8B02]"
            >
              Tour Packages
            </Link>
            <Link
              to={"/contact-us"}
              className="hover:text-[#FA8B02] active:text-[#FA8B02]"
            >
              Contact Us
            </Link>
          </nav>
          <button
            className="md:hidden order-2 md:order-0 ml-3"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="w-8 h-8  "
            >
              <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z" />
            </svg>
          </button>
          <div className="flex items-center order-1 md:order-0 lg:ml-41.75 md:ml-15 text-[15px] lg:text-[17px] font-medium text-black">
            <button className="flex items-center ">
              Eng
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.6">
                  <path
                    d="M15.4168 7.2915L10.0002 12.7082L4.5835 7.2915"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="black"
                  />
                </g>
              </svg>
            </button>
            {session === null && (
              <div className="hidden md:flex items-center ">
                <button
                  onClick={() => setLoginOpen(true)}
                  className="w-19.25 h-11.75 ml-2.5 cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => setSignUpOpen(true)}
                  className="lg:w-42 w-27.5 bg-[#FA8B02] lg:h-11.75 h-9.5 rounded-[50px] text-[15px] lg:text-[17px] text-white font-medium ml-2.5"
                >
                  Sign Up
                </button>
              </div>
            )}
            {session && (
              <UserMenu avatarUrl={session.user.user_metadata?.avatar_url} />
            )}
          </div>
          {menuOpen && (
            <nav className="absolute top-full right-0 w-full bg-white/40 shadow-lg flex flex-col  items-center   md:hidden font-medium text-black text-[16px] backdrop-blur-md ">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/50 w-full text-center h-12.5 flex justify-center items-center"
              >
                Home
              </Link>
              <Link
                to="/about-us"
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/50 w-full text-center h-12.5 flex justify-center items-center"
              >
                About Us
              </Link>
              <Link
                to="/tour-packages"
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/50 w-full text-center h-12.5 flex justify-center items-center"
              >
                Tour Packages
              </Link>
              <Link
                to="/contact-us"
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/50 w-full text-center h-12.5 flex justify-center items-center"
              >
                Contact Us
              </Link>
              {session === null && (
                <div className="flex gap-13 h-17.5 items-center">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setLoginOpen(true);
                    }}
                    className=" w-25 bg-white h-10 rounded-[50px] text-[16px] text-black font-medium"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setSignUpOpen(true);
                    }}
                    className="w-25 bg-[#FA8B02] h-10 rounded-[50px] text-[16px] text-white font-medium"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;
