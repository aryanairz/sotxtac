// ---------------------------------------------------------------------------
// PREVIOUS DESIGN (centered title + horizontal pill list with red dot
// separators). Kept here as a fallback — to revert, delete the new
// implementation at the bottom of this file and uncomment this block.
// ---------------------------------------------------------------------------
//
// const brandsOld = [
//   "Glock",
//   "Sig Sauer",
//   "Smith & Wesson",
//   "Ruger",
//   "Springfield Armory",
//   "Beretta",
//   "CZ",
//   "Colt",
//   "Mossberg",
//   "Remington",
//   "Winchester",
// ];
//
// export default function BrandsOld() {
//   return (
//     <section className="bg-ink-900 py-20 md:py-24 border-t border-ink-700">
//       <div className="container-fluid">
//         <div className="text-center max-w-2xl mx-auto">
//           <div className="mb-5 flex items-center justify-center gap-3">
//             <span className="h-px w-10 bg-accent" aria-hidden />
//             <span className="font-display uppercase tracking-widest text-xs text-muted">
//               Inventory
//             </span>
//             <span className="h-px w-10 bg-accent" aria-hidden />
//           </div>
//           <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl leading-tight">
//             Brands We Carry
//           </h2>
//         </div>
//
//         <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 max-w-5xl mx-auto">
//           {brandsOld.map((brand, i) => (
//             <li key={brand} className="flex items-center gap-x-8">
//               <span className="font-display uppercase tracking-wider text-lg sm:text-xl md:text-2xl text-white whitespace-nowrap">
//                 {brand}
//               </span>
//               {i < brandsOld.length - 1 && (
//                 <span className="hidden sm:inline-block h-1 w-1 rounded-sm bg-accent" aria-hidden />
//               )}
//             </li>
//           ))}
//         </ul>
//
//         <p className="mt-10 text-center text-sm text-muted">
//           And many more. Stop by to see our full inventory.
//         </p>
//       </div>
//     </section>
//   );
// }
// ---------------------------------------------------------------------------

const brands = [
  "Glock",
  "Sig Sauer",
  "Smith & Wesson",
  "Ruger",
  "Springfield Armory",
  "Beretta",
  "CZ",
  "Colt",
  "Mossberg",
  "Remington",
  "Winchester",
];

export default function Brands() {
  return (
    <section className="bg-ink-900 py-14 md:py-16 border-t border-white/10">
      <div className="container-fluid">
        <h2 className="heading-xl text-4xl sm:text-5xl md:text-6xl leading-tight mb-8">
          Brands We Carry
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 border-t border-white/5">
          {brands.map((brand) => (
            <li
              key={brand}
              className="group relative border-b border-white/5 py-5 sm:py-6"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 h-px w-8 bg-accent transition-all duration-200 ease-out group-hover:h-0.5 group-hover:w-16"
              />
              <span className="font-display uppercase tracking-wider text-xl sm:text-2xl text-white group-hover:text-accent transition-colors duration-200">
                {brand}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
