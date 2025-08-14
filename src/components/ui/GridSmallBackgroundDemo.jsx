// import { cn } from "@/lib/utils";
import { cn } from "../../lib/utils";
import React from "react";

// export function GridSmallBackgroundDemo({ children }) {
//   return (
//     <div className="relative flex h-[50rem] w-full items-center justify-center bg-white ">
//       <div
//         className={cn(
//           "absolute inset-0",
//           "[background-size:20px_20px]",
//           "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
//           "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
//         )}
//       />
//       {/* Radial gradient for the container to give a faded look */}
//       <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] "></div>
//       <div className="relative z-20 bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text py-8 text-4xl font-bold text-transparent sm:text-7xl">
//         {children}
//       </div>
//       {/* <div className="relative z-20  bg-clip-text text-transparent">

//       </div> */}
//     </div>
//   );
// }

// export function GridSmallBackgroundDemo() {
//   return (
//     <div
//       className={cn(
//         "absolute inset-0",
//         "[background-size:20px_20px]",
//         "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
//         "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
//       )}
//     />
//   );
// }

// export function GridSmallBackgroundDemo({ children }) {
//   return (
//     <div className="relative w-full">
//       <div
//         className={cn(
//           "absolute inset-0 -z-10", // behind content
//           "[background-size:20px_20px]",
//           "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
//           "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
//         )}
//       />
//       {children}
//     </div>
//   );
// }

// export function GridSmallBackgroundDemo({ children }) {
//   return (
//     <div className="relative w-full">
//       {/* Background grid */}
//       <div
//         className={cn(
//           "absolute inset-0 -z-10",
//           "[background-size:20px_20px]",
//           "[background-image:linear-gradient(to_right,#d1d1d1_1px,transparent_1px),linear-gradient(to_bottom,#d1d1d1_1px,transparent_1px)]",
//           "dark:[background-image:linear-gradient(to_right,#555_1px,transparent_1px),linear-gradient(to_bottom,#555_1px,transparent_1px)]"
//         )}
//       />
//       {children}
//     </div>
//   );
// }

export default function ModernGridBackground({ children }) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080803a_1px,transparent_1px),linear-gradient(to_bottom,#8080803a_1px,transparent_1px)] bg-[size:24px_24px] animate-pulse" />

      {/* Floating gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />

      {/* Radial gradient overlay - softer fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),transparent)]" />

      {children}
    </div>
  );
}
