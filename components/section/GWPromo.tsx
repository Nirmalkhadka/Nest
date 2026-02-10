// import { Container } from "@/components/ui/container";

// const GW_APPS = [
//   { initial: "G", color: "bg-[#ea4335]" },
//   { initial: "C", color: "bg-[#4285f4]" },
//   { initial: "D", color: "bg-gradient-to-br from-[#4285f4] via-[#34a853] to-[#fbbc04]" },
//   { initial: "D", color: "bg-[#4285f4]" },
//   { initial: "S", color: "bg-[#34a853]" },
//   { initial: "S", color: "bg-[#fbbc04]" },
//   { initial: "M", color: "bg-[#00897b]" },
// ];

// export function GWPromo() {
//   return (
//     <section
//       className="py-16 md:py-24"
//       style={{
//         background: "linear-gradient(to right, #f8f5ff 0%, #e8f4fc 100%)",
//       }}
//     >
//       <Container>
//         <div className="flex flex-col items-center text-center">
//           <h2 className="max-w-4xl text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
//             के{" "}
//             <span className="text-[#4285f4]">Google Workspace</span> तपाईको business growth को लागि{" "}
//             <span className="text-[#4285f4]">best fit हो?</span>
//           </h2>
//           <p className="mt-6 max-w-2xl text-lg text-gray-700">
//             Tailored Plans तपाईको Online Presence को हरेक पहलुलाई Elevate र Empower गर्न
//           </p>
//           <div className="mt-8 flex flex-wrap justify-center gap-4">
//             {GW_APPS.map((app, i) => (
//               <div
//                 key={i}
//                 className={`flex h-12 w-12 items-center justify-center rounded-lg text-white shadow ${app.color}`}
//                 aria-hidden
//               >
//                 <span className="text-sm font-bold">{app.initial}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }
