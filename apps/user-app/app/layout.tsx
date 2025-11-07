// import "./globals.css";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import { Providers } from "../provider";
// import { AppbarClient } from "../components/AppbarClient";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Wallet",
//   description: "Simple wallet app",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }): JSX.Element {
//   return (
//     <html lang="en">
//       <Providers>
//         <body className={inter.className}>
//           <div className="min-w-screen min-h-screen bg-[#ebe6e6]">
//             <AppbarClient />
//             {children}
//           </div>
//         </body>
//       </Providers>
//     </html>
//   );
// }

import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "../provider";
import { AppbarClient } from "../components/AppbarClient";
import { Toaster } from "react-hot-toast"; // ✅ import toast provider

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wallet",
  description: "Simple wallet app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <Providers>
        <body className={inter.className}>
          <div className="min-w-screen min-h-screen bg-[#ebe6e6]">
            <AppbarClient />
            {children}
          </div>

          {/* ✅ Global toast container (works for all pages) */}
          <Toaster
            position="top-center"
            reverseOrder={false}
            toastOptions={{
              style: {
                background: "#ffffff",
                color: "#000",
                border: "1px solid #e0e0e0",
                borderRadius: "12px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              },
              success: {
                iconTheme: {
                  primary: "#00baf2", // Paytm blue
                  secondary: "#ffffff",
                },
              },
            }}
          />
        </body>
      </Providers>
    </html>
  );
}

