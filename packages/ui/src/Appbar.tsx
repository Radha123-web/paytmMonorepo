// import { Button } from "./button";

// interface AppbarProps {
//     user?: {
//         name?: string | null;
//     },
//     // TODO: can u figure out what the type should be here?
//     onSignin: any,
//     onSignout: any
// }

// export const Appbar = ({
//     user,
//     onSignin,
//     onSignout
// }: AppbarProps) => {
//     return <div className="flex justify-between border-b px-4 border-slate-300">
//         <div className="text-lg flex flex-col justify-center">
//             PayTM
//         </div>
//         <div className="flex flex-col justify-center pt-2">
//             <Button onClick={user ? onSignout : onSignin}>{user ? "Logout" : "Login"}</Button>
//         </div>
//     </div>
// }

// import React from "react";

// interface AppbarProps {
//   user?: {
//     name?: string | null;
//   };
//   onSignin: () => void;
//   onSignout: () => void;
// }

// export const Appbar = ({ user, onSignin, onSignout }: AppbarProps) => {
//   return (
//     <>
//       <style>{`
//         .appbar {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding: 10px 40px;
//           border-bottom: 1px solid #e5e7eb;
//           background: #fff;
//           font-family: "Inter", sans-serif;
//         }

//         .appbar-left {
//           display: flex;
//           align-items: center;
//           gap: 40px;
//         }

//         .logo {
//           display: flex;
//           align-items: center;
//           font-size: 22px;
//           font-weight: bold;
//         }

//         .logo-pay {
//           color: #002e6e;
//         }

//         .logo-tm {
//           color: #00baf2;
//         }

//         .logo-heart {
//           color: #e63946;
//           margin: 0 6px;
//         }

//         .logo-upi {
//           color: #555;
//           font-weight: 500;
//         }

//         .nav-links {
//           display: flex;
//           gap: 25px;
//         }

//         .nav-links a {
//           text-decoration: none;
//           color: #111;
//           font-weight: 500;
//           font-size: 15px;
//         }

//         .nav-links a:hover {
//           color: #00baf2;
//         }

//         .appbar-right {
//           display: flex;
//           align-items: center;
//           gap: 25px;
//         }

//         .download-link {
//           text-decoration: none;
//           color: #002e6e;
//           font-weight: 500;
//           font-size: 15px;
//         }

//         .sign-btn {
//           background-color: #002e6e;
//           color: white;
//           border: none;
//           padding: 8px 18px 8px 12px;
//           border-radius: 20px;
//           font-size: 15px;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           transition: background 0.2s ease;
//         }

//         .sign-btn:hover {
//           background-color: #0040a0;
//         }

//         .sign-btn .avatar {
//           width: 20px;
//           height: 20px;
//           border-radius: 50%;
//           background: #00baf2;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: #fff;
//           font-size: 12px;
//         }
//       `}</style>

//       <div className="appbar">
//         <div className="appbar-left">
//           <div className="logo">
//             <span className="logo-pay">pay</span>
//             <span className="logo-tm">tm</span>
//             <span className="logo-heart">❤️</span>
//             <span className="logo-upi">UPI</span>
//           </div>
//           <nav className="nav-links">
//             <a href="#">Recharge & Bills</a>
//             <a href="#">Ticket Booking</a>
//             <a href="#">Payments & Services</a>
//             <a href="#">Paytm for Business</a>
//             <a href="#">Company</a>
//           </nav>
//         </div>

//         <div className="appbar-right">
          
//           <button
//             className="sign-btn"
//             onClick={user ? onSignout : onSignin}
//           >
//             <span className="avatar">👤</span>
//             {user ? "Sign Out" : "Sign In"}
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };
import React from "react";

interface AppbarProps {
  user?: {
    name?: string | null;
  };
  onSignin: () => void;
  onSignout: () => void;
}

export const Appbar = ({ user, onSignin, onSignout }: AppbarProps) => {
  return (
    <div className="flex justify-between items-center px-10 py-3 border-b border-gray-200 bg-white font-inter">
      {/* Left side */}
      <div className="flex items-center gap-10">
        {/* Logo */}
        <div className="flex items-center text-[22px] font-bold">
          <span className="text-[#002e6e]">pay</span>
          <span className="text-[#00baf2]">tm</span>
          <span className="text-red-500 mx-1">❤️</span>
          <span className="text-gray-600 font-medium">UPI</span>
        </div>

        {/* Navigation links */}
        <nav className="flex gap-6 text-[15px] font-medium">
          <a href="#" className="hover:text-[#00baf2]">
            Recharge & Bills
          </a>
          <a href="#" className="hover:text-[#00baf2]">
            Ticket Booking
          </a>
          <a href="#" className="hover:text-[#00baf2]">
            Payments & Services
          </a>
          <a href="#" className="hover:text-[#00baf2]">
            Paytm for Business
          </a>
          <a href="#" className="hover:text-[#00baf2]">
            Company
          </a>
        </nav>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6">
        <button
          className="flex items-center gap-2 bg-[#002e6e] text-white px-4 py-2 rounded-full text-[15px] font-medium hover:bg-[#0040a0] transition"
          onClick={user ? onSignout : onSignin}
        >
          <span className="w-5 h-5 rounded-full bg-[#00baf2] flex items-center justify-center text-xs">
            👤
          </span>
          {user ? "Sign Out" : "Sign In"}
        </button>
      </div>
    </div>
  );
};
