// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ProjectImage } from "./ProjectImage";
// import {
//   Mail,
//   MapPin,
//   Home,
//   User,
//   Code2,
//   Briefcase,
//   Folder,
//   Grid3x3,
//   FileText,
//   MessageCircle,
//   ArrowUpRight,
//   Heart,
//   Code,
//   GraduationCap,
//   Rocket,
//   Zap,
//   Target,
//   Globe2,
//   Smartphone,
//   Server,
//   PenTool,
//   type LucideIcon,
// } from "lucide-react";

// import { profile, nav, services } from "@/lib/data";
// import { getIcon } from "./icon-map";
// import { GithubIcon, LinkedinIcon } from "./BrandIcons";
// import { Reveal, RevealStagger, staggerItem } from "./Reveal";

// /* -------------------------------------------------------------------------- */
// /* NAVIGATION ICONS                                                           */
// /* -------------------------------------------------------------------------- */

// const NAV_ICONS: Record<string, LucideIcon> = {
//   "/": Home,
//   "/about": User,
//   "/skills": Code2,
//   "/experience": Briefcase,
//   "/projects": Folder,
//   "/services": Grid3x3,
//   "/resume": FileText,
//   "/contact": Mail,
// };

// /* -------------------------------------------------------------------------- */
// /* EXPLORE NAVIGATION                                                         */
// /* -------------------------------------------------------------------------- */

// const exploreLeft = ["/", "/about", "/skills", "/projects"]
//   .map((href) => nav.find((n) => n.href === href))
//   .filter((n): n is (typeof nav)[number] => Boolean(n));

// const exploreRight = ["/experience", "/services", "/resume", "/contact"]
//   .map((href) => nav.find((n) => n.href === href))
//   .filter((n): n is (typeof nav)[number] => Boolean(n));

// /* -------------------------------------------------------------------------- */
// /* SOCIALS                                                                    */
// /* -------------------------------------------------------------------------- */

// const socials = [
//   {
//     href: profile.github,
//     icon: GithubIcon,
//     label: "GitHub",
//   },
//   {
//     href: profile.linkedin,
//     icon: LinkedinIcon,
//     label: "LinkedIn",
//   },
//   {
//     href: profile.whatsapp,
//     icon: MessageCircle,
//     label: "WhatsApp",
//   },
//   {
//     href: `mailto:${profile.email}`,
//     icon: Mail,
//     label: "Email",
//   },
// ];

// /* -------------------------------------------------------------------------- */
// /* OPPORTUNITIES                                                              */
// /* -------------------------------------------------------------------------- */

// const opportunities = [
//   {
//     icon: Briefcase,
//     title: "Full-Time Roles",
//     subtitle: "Junior / Mid-Level",
//   },
//   {
//     icon: GraduationCap,
//     title: "Paid Internships",
//     subtitle: "Learn · Build · Grow",
//   },
//   {
//     icon: Rocket,
//     title: "Freelance Projects",
//     subtitle: "Flexible · Reliable · Professional",
//   },
// ];

// /* -------------------------------------------------------------------------- */
// /* VALUE PROPS                                                                */
// /* -------------------------------------------------------------------------- */

// const valueProps = [
//   {
//     icon: Code,
//     label: "Clean Code",
//   },
//   {
//     icon: Zap,
//     label: "Fast Delivery",
//   },
//   {
//     icon: Target,
//     label: "Client Focused",
//   },
// ];

// /* -------------------------------------------------------------------------- */
// /* WORLD MAP                                                                  */
// /* -------------------------------------------------------------------------- */

// function WorldMap() {
//   return (
//     <div
//       className="
//         pointer-events-none
//         absolute
//         bottom-1
//         right-2
//         w-[190px]
//         sm:w-[225px]
//         h-[82px]
//         sm:h-[95px]
//         opacity-[0.24]
//       "
//       aria-hidden="true"
//     >
//       <svg
//         viewBox="0 0 900 390"
//         className="w-full h-full"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         {/* North America */}
//         <path
//           d="M84 75L122 47L178 43L215 62L243 59L271 81L251 103L225 106L209 132L185 134L172 160L143 153L135 129L110 120L99 98L73 94L84 75Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.35)"
//           strokeWidth="3"
//         />

//         {/* Central America */}
//         <path
//           d="M209 137L228 145L237 162L226 177L214 165L204 148L209 137Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.32)"
//           strokeWidth="3"
//         />

//         {/* South America */}
//         <path
//           d="M257 175L285 187L300 218L292 248L279 279L260 314L240 339L223 328L226 298L218 273L226 246L220 217L235 193L257 175Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Europe */}
//         <path
//           d="M409 91L430 75L457 77L476 91L465 106L443 108L431 120L410 111L409 91Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Africa */}
//         <path
//           d="M426 125L459 124L482 145L485 178L474 214L457 250L438 266L420 243L414 210L400 180L405 151L426 125Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Asia */}
//         <path
//           d="M474 76L519 58L572 60L613 76L659 70L709 89L755 111L786 137L767 160L731 158L711 177L676 173L650 189L613 177L583 160L552 158L527 142L495 139L477 120L465 104L474 76Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* India / South Asia */}
//         <path
//           d="M580 158L602 171L611 195L596 217L581 201L570 180L580 158Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Southeast Asia */}
//         <path
//           d="M625 191L648 198L657 218L648 233L632 222L620 208L625 191Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Australia */}
//         <path
//           d="M696 252L727 238L765 247L788 269L780 293L752 307L719 300L696 281L696 252Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Japan */}
//         <path
//           d="M779 137L790 145L788 158L779 166L773 155L779 137Z"
//           fill="rgba(79,210,160,0.18)"
//           stroke="rgba(79,210,160,0.34)"
//           strokeWidth="3"
//         />

//         {/* Decorative points */}
//         <g fill="rgba(79,210,160,0.30)">
//           <circle cx="307" cy="101" r="2.5" />
//           <circle cx="330" cy="128" r="2.5" />
//           <circle cx="349" cy="157" r="2.5" />
//           <circle cx="365" cy="187" r="2.5" />
//           <circle cx="530" cy="221" r="2.5" />
//           <circle cx="551" cy="250" r="2.5" />
//           <circle cx="677" cy="213" r="2.5" />
//           <circle cx="808" cy="191" r="2.5" />
//         </g>

//         {/* Lahore marker */}
//         <circle
//           cx="584"
//           cy="178"
//           r="14"
//           fill="rgba(79,210,160,0.08)"
//           stroke="rgba(79,210,160,0.25)"
//           strokeWidth="2"
//         />

//         <circle
//           cx="584"
//           cy="178"
//           r="5"
//           fill="#4fd2a0"
//         />

//         <circle
//           cx="584"
//           cy="178"
//           r="10"
//           stroke="#4fd2a0"
//           strokeOpacity="0.35"
//           strokeWidth="2"
//         >
//           <animate
//             attributeName="r"
//             values="8;13;8"
//             dur="2.6s"
//             repeatCount="indefinite"
//           />
//           <animate
//             attributeName="opacity"
//             values="0.55;0.05;0.55"
//             dur="2.6s"
//             repeatCount="indefinite"
//           />
//         </circle>
//       </svg>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* FOOTER                                                                     */
// /* -------------------------------------------------------------------------- */

// export function Footer() {
//   return (
//     <footer className="px-3 sm:px-4 md:px-5 pb-3 pt-5 md:pt-6">
//       <div
//         className="
//           relative
//           max-w-[1400px]
//           mx-auto
//           rounded-[24px]
//           md:rounded-[28px]
//           overflow-hidden
//           border
//           border-[#16302a]
//         "
//         style={{
//           background:
//             "radial-gradient(circle at 84% 8%, rgba(78,166,139,0.11), transparent 38%), linear-gradient(150deg, #071311 0%, #06100e 52%, #091714 100%)",
//         }}
//       >
//         {/* Background grid */}
//         <div
//           className="absolute inset-0 pointer-events-none opacity-[0.035]"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.75) 1px, transparent 1px)",
//             backgroundSize: "42px 42px",
//           }}
//           aria-hidden="true"
//         />

//         {/* Ambient glow */}
//         <div
//           className="
//             pointer-events-none
//             absolute
//             -top-24
//             right-[-60px]
//             w-[320px]
//             h-[230px]
//             rounded-full
//             bg-[#4fd2a0]/[0.06]
//             blur-3xl
//           "
//           aria-hidden="true"
//         />

//         {/* ================================================================ */}
//         {/* TOP CTA                                                          */}
//         {/* ================================================================ */}

//         <section className="relative z-10 px-6 md:px-10 lg:px-12 pt-6 md:pt-7 pb-5">
//           <div className="grid lg:grid-cols-[1.3fr_0.8fr] gap-7 lg:gap-10 items-center">
//             {/* CTA COPY */}

//             <Reveal>
//               <div>
//                 <span
//                   className="
//                     inline-flex
//                     items-center
//                     gap-2
//                     rounded-full
//                     border
//                     border-[#4fd2a0]/20
//                     bg-[#4fd2a0]/[0.035]
//                     px-3
//                     py-1.5
//                     mb-4
//                   "
//                 >
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0] animate-pulse" />

//                   <span className="mono-label text-[9px] tracking-[0.13em] text-[#4fd2a0]">
//                     LET&apos;S WORK TOGETHER
//                   </span>
//                 </span>

//                 <h2
//                   className="
//                     font-display
//                     font-semibold
//                     tracking-[-0.04em]
//                     leading-[1.04]
//                     text-white
//                     text-[1.85rem]
//                     sm:text-[2.15rem]
//                     md:text-[2.35rem]
//                     lg:text-[2.55rem]
//                     max-w-[680px]
//                   "
//                 >
//                   Let&apos;s build something
//                   <br />
//                   <span className="text-[#4fd2a0]">
//                     that makes an impact.
//                   </span>
//                 </h2>

//                 <p className="mt-2.5 max-w-[560px] text-[12.5px] md:text-[13px] leading-6 text-white/50">
//                   I help startups, businesses, and founders turn ideas into
//                   high-quality digital products that users love.
//                 </p>

//                 <div className="flex flex-wrap items-center gap-2.5 mt-4">
//                   <motion.a
//                     href={`mailto:${profile.email}`}
//                     whileHover={{ y: -2 }}
//                     whileTap={{ scale: 0.98 }}
//                     className="
//                       inline-flex
//                       items-center
//                       gap-2
//                       rounded-lg
//                       bg-[#4fd2a0]
//                       text-[#06120f]
//                       px-4
//                       py-2.5
//                       text-[11.5px]
//                       font-semibold
//                       shadow-[0_7px_22px_rgba(79,210,160,0.14)]
//                       hover:bg-[#61ddb0]
//                       transition-colors
//                     "
//                   >
//                     <Mail size={12} />
//                     Hire Me
//                     <ArrowUpRight size={12} />
//                   </motion.a>

//                   <Link
//                     href="/projects"
//                     className="
//                       inline-flex
//                       items-center
//                       gap-2
//                       rounded-lg
//                       border
//                       border-white/14
//                       bg-white/[0.02]
//                       text-white/80
//                       px-4
//                       py-2.5
//                       text-[11.5px]
//                       font-medium
//                       hover:bg-white/[0.05]
//                       hover:border-white/25
//                       transition-all
//                     "
//                   >
//                     View My Work
//                     <ArrowUpRight size={12} />
//                   </Link>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">
//                   {valueProps.map(({ icon: Icon, label }) => (
//                     <div
//                       key={label}
//                       className="flex items-center gap-1.5"
//                     >
//                       <Icon
//                         size={12}
//                         className="text-[#4fd2a0]"
//                       />

//                       <span className="text-[9.5px] text-white/40">
//                         {label}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </Reveal>

//             {/* AVAILABILITY CARD */}

//             <Reveal delay={0.08}>
//               <motion.div
//                 whileHover={{ y: -2 }}
//                 className="
//                   relative
//                   overflow-hidden
//                   rounded-[17px]
//                   border
//                   border-white/10
//                   bg-white/[0.03]
//                   backdrop-blur-md
//                   p-4
//                   md:p-4.5
//                   min-h-[198px]
//                 "
//               >
//                 <div className="relative z-10">
//                   <div className="flex items-center gap-2 mb-2.5">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0]" />

//                     <span className="mono-label text-[8.5px] tracking-[0.15em] text-[#4fd2a0]">
//                       AVAILABLE FOR PROJECTS
//                     </span>
//                   </div>

//                   <h3 className="text-[15px] font-semibold text-white">
//                     Open to new opportunities
//                   </h3>

//                   <div className="mt-3 space-y-2.5">
//                     {opportunities.map(
//                       ({ icon: Icon, title, subtitle }) => (
//                         <Opportunity
//                           key={title}
//                           icon={<Icon size={13} />}
//                           title={title}
//                           subtitle={subtitle}
//                         />
//                       )
//                     )}
//                   </div>

//                   <div className="flex items-center gap-1.5 mt-3.5 pt-3 border-t border-white/10">
//                     <MapPin
//                       size={12}
//                       className="text-[#4fd2a0]"
//                     />

//                     <span className="text-[10px] text-white/55">
//                       {profile.location}
//                     </span>
//                   </div>
//                 </div>

//                 <WorldMap />
//               </motion.div>
//             </Reveal>
//           </div>
//         </section>

//         {/* Divider */}

//         <div className="relative z-10 mx-6 md:mx-10 lg:mx-12 border-t border-white/[0.08]" />

//         {/* ================================================================ */}
//         {/* LOWER FOOTER                                                     */}
//         {/* ================================================================ */}

//         <RevealStagger
//           className="
//             relative
//             z-10
//             grid
//             sm:grid-cols-2
//             lg:grid-cols-[1.15fr_0.85fr_1.05fr_0.9fr]
//             gap-6
//             lg:gap-7
//             px-6
//             md:px-10
//             lg:px-12
//             py-5
//             md:py-6
//           "
//           stagger={0.05}
//         >
//           {/* IDENTITY */}

//           <motion.div variants={staggerItem}>
//             <div className="flex items-center gap-2.5 mb-2.5">
//               <div
//                 className="
//                   relative
//                   w-9
//                   h-9
//                   shrink-0
//                   rounded-full
//                   border
//                   border-[#2d6a56]
//                   bg-[#0d1b18]
//                   p-1.5
//                 "
//               >
//                 <ProjectImage
//                   src="logo"
//                   alt="Muhammad Awais logo"
//                   fill
//                   sizes="36px"
//                   className="object-contain p-1"
//                 />
//               </div>

//               <div>
//                 <p className="font-display text-[13px] font-semibold text-white">
//                   Muhammad{" "}
//                   <span className="text-[#4fd2a0]">Awais</span>
//                 </p>

//                 <p className="mono-label text-[7px] text-[#4fd2a0]/75">
//                   FULL-STACK &amp; MOBILE DEVELOPER
//                 </p>
//               </div>
//             </div>

//             <p className="text-white/42 text-[10.5px] leading-[1.6] max-w-[290px]">
//               I build clean, production-ready digital products with modern
//               technologies like React, Next.js, Flutter, and Node.js.
//             </p>

//             <div className="flex items-center gap-2 mt-2.5 text-[9.5px] text-white/45">
//               <MapPin size={10} className="text-[#4fd2a0]" />
//               {profile.location}
//             </div>

//             <div className="flex items-center gap-1.5 mt-3">
//               {socials.map(({ href, icon: Icon, label }) => (
//                 <motion.a
//                   key={label}
//                   href={href}
//                   target={
//                     href.startsWith("http") ||
//                     href.startsWith("mailto")
//                       ? "_blank"
//                       : undefined
//                   }
//                   rel="noopener noreferrer"
//                   aria-label={label}
//                   whileHover={{ y: -2 }}
//                   className="
//                     w-7
//                     h-7
//                     rounded-full
//                     bg-white/[0.03]
//                     border
//                     border-white/10
//                     flex
//                     items-center
//                     justify-center
//                     text-white/45
//                     hover:text-[#4fd2a0]
//                     hover:border-[#4fd2a0]/35
//                     transition-colors
//                   "
//                 >
//                   <Icon size={11} />
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           {/* EXPLORE */}

//           <motion.div variants={staggerItem}>
//             <FooterHeading text="Explore" />

//             <div className="grid grid-cols-2 gap-x-4">
//               <ul className="space-y-2">
//                 {exploreLeft.map((item) => {
//                   const Icon = NAV_ICONS[item.href] ?? Home;

//                   return (
//                     <li key={item.href}>
//                       <FooterLink
//                         href={item.href}
//                         icon={<Icon size={11} />}
//                         label={item.label}
//                       />
//                     </li>
//                   );
//                 })}
//               </ul>

//               <ul className="space-y-2">
//                 {exploreRight.map((item) => {
//                   const Icon = NAV_ICONS[item.href] ?? Home;

//                   return (
//                     <li key={item.href}>
//                       <FooterLink
//                         href={item.href}
//                         icon={<Icon size={11} />}
//                         label={item.label}
//                       />
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>
//           </motion.div>

//           {/* WHAT I DO */}

//           <motion.div variants={staggerItem}>
//             <FooterHeading text="What I Do" />

//             <div className="space-y-2.5">
//               {services.map((service) => {
//                 const Icon = getIcon(service.icon);

//                 return (
//                   <motion.div
//                     key={service.title}
//                     whileHover={{ x: 2 }}
//                     className="flex items-start gap-2"
//                   >
//                     <div
//                       className="
//                         w-6
//                         h-6
//                         shrink-0
//                         rounded-md
//                         border
//                         border-[#4fd2a0]/18
//                         bg-[#4fd2a0]/[0.04]
//                         flex
//                         items-center
//                         justify-center
//                       "
//                     >
//                       <Icon
//                         size={11}
//                         className="text-[#4fd2a0]"
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <p className="text-[10.5px] font-medium text-white/72">
//                         {service.title}
//                       </p>

//                       <p className="text-[8.5px] text-white/30 mt-0.5 truncate">
//                         {service.tech.slice(0, 3).join(", ")}
//                       </p>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </motion.div>

//           {/* LET'S TALK */}

//           <motion.div variants={staggerItem}>
//             <FooterHeading text="Let's Talk" />

//             <p className="text-[10.5px] leading-[1.6] text-white/42 max-w-[230px]">
//               Have a project in mind?
//               <br />
//               I&apos;d love to hear about it.
//             </p>

//             <motion.a
//               href={`mailto:${profile.email}`}
//               whileHover={{ y: -2 }}
//               className="
//                 mt-3
//                 flex
//                 items-center
//                 justify-center
//                 gap-1.5
//                 w-full
//                 rounded-lg
//                 border
//                 border-[#4fd2a0]/40
//                 bg-[#4fd2a0]/[0.02]
//                 text-[#4fd2a0]
//                 px-3
//                 py-2
//                 text-[10px]
//                 font-medium
//                 hover:bg-[#4fd2a0]/[0.06]
//                 transition-colors
//               "
//             >
//               Let&apos;s Work Together
//               <ArrowUpRight size={11} />
//             </motion.a>

//             <motion.a
//               href={profile.resumeUrl}
//               download
//               whileHover={{ y: -2 }}
//               className="
//                 flex
//                 items-center
//                 gap-2.5
//                 rounded-lg
//                 bg-white/[0.025]
//                 border
//                 border-white/[0.06]
//                 p-2.5
//                 mt-2
//                 hover:bg-white/[0.05]
//                 transition-colors
//               "
//             >
//               <div
//                 className="
//                   w-7
//                   h-7
//                   rounded-md
//                   bg-[#4fd2a0]/[0.07]
//                   flex
//                   items-center
//                   justify-center
//                   shrink-0
//                 "
//               >
//                 <FileText
//                   size={11}
//                   className="text-[#4fd2a0]"
//                 />
//               </div>

//               <div className="min-w-0 flex-1">
//                 <p className="text-[10px] font-medium text-white/70">
//                   View My Resume
//                 </p>

//                 <p className="text-[8px] text-white/28 mt-0.5">
//                   Download my complete resume
//                 </p>
//               </div>

//               <ArrowUpRight
//                 size={11}
//                 className="text-white/30 shrink-0"
//               />
//             </motion.a>
//           </motion.div>
//         </RevealStagger>

//         {/* ================================================================ */}
//         {/* BOTTOM BAR                                                       */}
//         {/* ================================================================ */}

//         <div
//           className="
//             relative
//             z-10
//             mx-4
//             md:mx-6
//             lg:mx-8
//             mb-3
//             rounded-xl
//             border
//             border-white/[0.06]
//             bg-white/[0.012]
//             px-4
//             py-2.5
//             grid
//             gap-2
//             md:grid-cols-3
//             items-center
//             text-center
//           "
//         >
//           <p className="text-white/25 text-[8.5px] md:text-left">
//             © {new Date().getFullYear()} Muhammad Awais. All rights reserved.
//           </p>

//           <p className="text-white/22 text-[8.5px] italic">
//             &ldquo;Code. Build. Ship. Repeat.&rdquo;
//           </p>

//           <p className="text-white/25 text-[8.5px] flex items-center justify-center md:justify-end gap-1">
//             Built with
//             <Heart
//               size={8}
//               className="text-red-400 fill-red-400/40"
//             />
//             <span className="text-[#4fd2a0]">passion</span>
//             &amp; coffee ☕
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* SMALL COMPONENTS                                                           */
// /* -------------------------------------------------------------------------- */

// function FooterHeading({ text }: { text: string }) {
//   return (
//     <div className="flex items-center gap-1.5 mb-3">
//       <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0]" />

//       <p className="mono-label text-[8.5px] tracking-[0.16em] text-white/65">
//         {text}
//       </p>
//     </div>
//   );
// }

// function FooterLink({
//   href,
//   icon,
//   label,
// }: {
//   href: string;
//   icon: React.ReactNode;
//   label: string;
// }) {
//   return (
//     <Link
//       href={href}
//       className="
//         group
//         flex
//         items-center
//         gap-1.5
//         text-[9.5px]
//         text-white/38
//         hover:text-white/75
//         transition-colors
//       "
//     >
//       <span className="text-white/22 group-hover:text-[#4fd2a0] transition-colors">
//         {icon}
//       </span>

//       {label}
//     </Link>
//   );
// }

// function MiniFeature({
//   icon,
//   text,
// }: {
//   icon: React.ReactNode;
//   text: string;
// }) {
//   return (
//     <div className="flex items-center gap-1.5">
//       <span className="text-[#4fd2a0]">{icon}</span>

//       <span className="text-[9px] text-white/38">
//         {text}
//       </span>
//     </div>
//   );
// }

// function Opportunity({
//   icon,
//   title,
//   subtitle,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   subtitle: string;
// }) {
//   return (
//     <div className="flex items-center gap-2.5">
//       <div
//         className="
//           flex
//           h-7
//           w-7
//           shrink-0
//           items-center
//           justify-center
//           rounded-md
//           border
//           border-[#4fd2a0]/18
//           bg-[#4fd2a0]/[0.04]
//           text-[#4fd2a0]
//         "
//       >
//         {icon}
//       </div>

//       <div>
//         <p className="text-[10.5px] font-medium text-white/72">
//           {title}
//         </p>

//         <p className="mt-0.5 text-[8.5px] text-white/30">
//           {subtitle}
//         </p>
//       </div>
//     </div>
//   );
// }


"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectImage } from "./ProjectImage";
import {
  Mail,
  MapPin,
  Home,
  User,
  Code2,
  Briefcase,
  Folder,
  Grid3x3,
  FileText,
  MessageCircle,
  ArrowUpRight,
  Heart,
  Code,
  GraduationCap,
  Rocket,
  Zap,
  Target,
  type LucideIcon,
} from "lucide-react";

import { profile, nav, services } from "@/lib/data";
import { getIcon } from "./icon-map";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";

/* -------------------------------------------------------------------------- */
/* NAVIGATION ICONS                                                           */
/* -------------------------------------------------------------------------- */

const NAV_ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/about": User,
  "/skills": Code2,
  "/experience": Briefcase,
  "/projects": Folder,
  "/services": Grid3x3,
  "/resume": FileText,
  "/contact": Mail,
};

/* -------------------------------------------------------------------------- */
/* EXPLORE NAVIGATION                                                         */
/* -------------------------------------------------------------------------- */

const exploreLeft = ["/", "/about", "/skills", "/projects"]
  .map((href) => nav.find((n) => n.href === href))
  .filter((n): n is (typeof nav)[number] => Boolean(n));

const exploreRight = ["/experience", "/services", "/resume", "/contact"]
  .map((href) => nav.find((n) => n.href === href))
  .filter((n): n is (typeof nav)[number] => Boolean(n));

/* -------------------------------------------------------------------------- */
/* SOCIALS                                                                    */
/* -------------------------------------------------------------------------- */

const socials = [
  {
    href: profile.github,
    icon: GithubIcon,
    label: "GitHub",
  },
  {
    href: profile.linkedin,
    icon: LinkedinIcon,
    label: "LinkedIn",
  },
  {
    href: profile.whatsapp,
    icon: MessageCircle,
    label: "WhatsApp",
  },
  {
    href: `mailto:${profile.email}`,
    icon: Mail,
    label: "Email",
  },
];

/* -------------------------------------------------------------------------- */
/* OPPORTUNITIES                                                              */
/* -------------------------------------------------------------------------- */

const opportunities = [
  {
    icon: Briefcase,
    title: "Full-Time Roles",
    subtitle: "Junior / Mid-Level",
  },
  {
    icon: GraduationCap,
    title: "Paid Internships",
    subtitle: "Learn · Build · Grow",
  },
  {
    icon: Rocket,
    title: "Freelance Projects",
    subtitle: "Flexible · Reliable · Professional",
  },
];

/* -------------------------------------------------------------------------- */
/* VALUE PROPS                                                                */
/* -------------------------------------------------------------------------- */

const valueProps = [
  {
    icon: Code,
    label: "Clean Code",
  },
  {
    icon: Zap,
    label: "Fast Delivery",
  },
  {
    icon: Target,
    label: "Client Focused",
  },
];

/* -------------------------------------------------------------------------- */
/* WORLD MAP                                                                  */
/* -------------------------------------------------------------------------- */

function WorldMap() {
  return (
    <div
      className="
        pointer-events-none
        absolute
        bottom-1
        right-2
        w-[190px]
        sm:w-[225px]
        h-[82px]
        sm:h-[95px]
        opacity-[0.24]
      "
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 900 390"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* North America */}
        <path
          d="M84 75L122 47L178 43L215 62L243 59L271 81L251 103L225 106L209 132L185 134L172 160L143 153L135 129L110 120L99 98L73 94L84 75Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.35)"
          strokeWidth="3"
        />

        {/* Central America */}
        <path
          d="M209 137L228 145L237 162L226 177L214 165L204 148L209 137Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.32)"
          strokeWidth="3"
        />

        {/* South America */}
        <path
          d="M257 175L285 187L300 218L292 248L279 279L260 314L240 339L223 328L226 298L218 273L226 246L220 217L235 193L257 175Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Europe */}
        <path
          d="M409 91L430 75L457 77L476 91L465 106L443 108L431 120L410 111L409 91Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Africa */}
        <path
          d="M426 125L459 124L482 145L485 178L474 214L457 250L438 266L420 243L414 210L400 180L405 151L426 125Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Asia */}
        <path
          d="M474 76L519 58L572 60L613 76L659 70L709 89L755 111L786 137L767 160L731 158L711 177L676 173L650 189L613 177L583 160L552 158L527 142L495 139L477 120L465 104L474 76Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* India / South Asia */}
        <path
          d="M580 158L602 171L611 195L596 217L581 201L570 180L580 158Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Southeast Asia */}
        <path
          d="M625 191L648 198L657 218L648 233L632 222L620 208L625 191Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Australia */}
        <path
          d="M696 252L727 238L765 247L788 269L780 293L752 307L719 300L696 281L696 252Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Japan */}
        <path
          d="M779 137L790 145L788 158L779 166L773 155L779 137Z"
          fill="rgba(79,210,160,0.18)"
          stroke="rgba(79,210,160,0.34)"
          strokeWidth="3"
        />

        {/* Decorative points */}
        <g fill="rgba(79,210,160,0.30)">
          <circle cx="307" cy="101" r="2.5" />
          <circle cx="330" cy="128" r="2.5" />
          <circle cx="349" cy="157" r="2.5" />
          <circle cx="365" cy="187" r="2.5" />
          <circle cx="530" cy="221" r="2.5" />
          <circle cx="551" cy="250" r="2.5" />
          <circle cx="677" cy="213" r="2.5" />
          <circle cx="808" cy="191" r="2.5" />
        </g>

        {/* Lahore marker */}
        <circle
          cx="584"
          cy="178"
          r="14"
          fill="rgba(79,210,160,0.08)"
          stroke="rgba(79,210,160,0.25)"
          strokeWidth="2"
        />

        <circle
          cx="584"
          cy="178"
          r="5"
          fill="#4fd2a0"
        />

        <circle
          cx="584"
          cy="178"
          r="10"
          stroke="#4fd2a0"
          strokeOpacity="0.35"
          strokeWidth="2"
        >
          <animate
            attributeName="r"
            values="8;13;8"
            dur="2.6s"
            repeatCount="indefinite"
          />

          <animate
            attributeName="opacity"
            values="0.55;0.05;0.55"
            dur="2.6s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* FOOTER                                                                     */
/* -------------------------------------------------------------------------- */

export function Footer() {
  return (
    <footer className="px-3 sm:px-4 md:px-5 pb-3 pt-5 md:pt-6">
      <div
        className="
          relative
          max-w-[1400px]
          mx-auto
          rounded-[24px]
          md:rounded-[28px]
          overflow-hidden
          border
          border-[#16302a]
        "
        style={{
          background:
            "radial-gradient(circle at 84% 8%, rgba(78,166,139,0.11), transparent 38%), linear-gradient(150deg, #071311 0%, #06100e 52%, #091714 100%)",
        }}
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.75) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
          aria-hidden="true"
        />

        {/* Ambient glow */}
        <div
          className="
            pointer-events-none
            absolute
            -top-24
            right-[-60px]
            w-[320px]
            h-[230px]
            rounded-full
            bg-[#4fd2a0]/[0.06]
            blur-3xl
          "
          aria-hidden="true"
        />

        {/* ================================================================== */}
        {/* TOP CTA                                                            */}
        {/* ================================================================== */}

        <section className="relative z-10 px-6 md:px-10 lg:px-12 pt-6 md:pt-7 pb-5">
          <div className="grid lg:grid-cols-[1.3fr_0.8fr] gap-7 lg:gap-10 items-center">
            {/* CTA COPY */}

            <Reveal>
              <div>
                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-[#4fd2a0]/20
                    bg-[#4fd2a0]/[0.035]
                    px-3
                    py-1.5
                    mb-4
                  "
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0] animate-pulse" />

                  <span className="mono-label text-[9px] tracking-[0.13em] text-[#4fd2a0]">
                    LET&apos;S WORK TOGETHER
                  </span>
                </span>

                <h2
                  className="
                    font-display
                    font-semibold
                    tracking-[-0.04em]
                    leading-[1.04]
                    text-white
                    text-[1.85rem]
                    sm:text-[2.15rem]
                    md:text-[2.35rem]
                    lg:text-[2.55rem]
                    max-w-[680px]
                  "
                >
                  Let&apos;s build something
                  <br />
                  <span className="text-[#4fd2a0]">
                    that makes an impact.
                  </span>
                </h2>

                <p className="mt-2.5 max-w-[560px] text-[12.5px] md:text-[13px] leading-6 text-white/50">
                  I help startups, businesses, and founders turn ideas into
                  high-quality digital products that users love.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 mt-4">
                  {/* HIRE ME → CONTACT PAGE */}
                  <Link
                    href="/contact"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      rounded-lg
                      bg-[#4fd2a0]
                      text-[#06120f]
                      px-4
                      py-2.5
                      text-[11.5px]
                      font-semibold
                      shadow-[0_7px_22px_rgba(79,210,160,0.14)]
                      hover:bg-[#61ddb0]
                      hover:-translate-y-0.5
                      transition-all
                    "
                  >
                    <Mail size={12} />
                    Hire Me
                    <ArrowUpRight size={12} />
                  </Link>

                  {/* VIEW MY WORK → PROJECTS */}
                  <Link
                    href="/projects"
                    className="
                      inline-flex
                      items-center
                      gap-2
                      rounded-lg
                      border
                      border-white/14
                      bg-white/[0.02]
                      text-white/80
                      px-4
                      py-2.5
                      text-[11.5px]
                      font-medium
                      hover:bg-white/[0.05]
                      hover:border-white/25
                      hover:-translate-y-0.5
                      transition-all
                    "
                  >
                    View My Work
                    <ArrowUpRight size={12} />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">
                  {valueProps.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-1.5"
                    >
                      <Icon
                        size={12}
                        className="text-[#4fd2a0]"
                      />

                      <span className="text-[9.5px] text-white/40">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* AVAILABILITY CARD */}

            <Reveal delay={0.08}>
              <motion.div
                whileHover={{ y: -2 }}
                className="
                  relative
                  overflow-hidden
                  rounded-[17px]
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-md
                  p-4
                  md:p-4.5
                  min-h-[198px]
                "
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0]" />

                    <span className="mono-label text-[8.5px] tracking-[0.15em] text-[#4fd2a0]">
                      AVAILABLE FOR PROJECTS
                    </span>
                  </div>

                  <h3 className="text-[15px] font-semibold text-white">
                    Open to new opportunities
                  </h3>

                  <div className="mt-3 space-y-2.5">
                    {opportunities.map(
                      ({ icon: Icon, title, subtitle }) => (
                        <Opportunity
                          key={title}
                          icon={<Icon size={13} />}
                          title={title}
                          subtitle={subtitle}
                        />
                      )
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 mt-3.5 pt-3 border-t border-white/10">
                    <MapPin
                      size={12}
                      className="text-[#4fd2a0]"
                    />

                    <span className="text-[10px] text-white/55">
                      {profile.location}
                    </span>
                  </div>
                </div>

                <WorldMap />
              </motion.div>
            </Reveal>
          </div>
        </section>

        {/* Divider */}

        <div className="relative z-10 mx-6 md:mx-10 lg:mx-12 border-t border-white/[0.08]" />

        {/* ================================================================== */}
        {/* LOWER FOOTER                                                       */}
        {/* ================================================================== */}

        <RevealStagger
          className="
            relative
            z-10
            grid
            sm:grid-cols-2
            lg:grid-cols-[1.15fr_0.85fr_1.05fr_0.9fr]
            gap-6
            lg:gap-7
            px-6
            md:px-10
            lg:px-12
            py-5
            md:py-6
          "
          stagger={0.05}
        >
          {/* IDENTITY */}

          <motion.div variants={staggerItem}>
            <div className="flex items-center gap-2.5 mb-2.5">
              <div
                className="
                  relative
                  w-9
                  h-9
                  shrink-0
                  rounded-full
                  border
                  border-[#2d6a56]
                  bg-[#0d1b18]
                  p-1.5
                "
              >
                <ProjectImage
                  src="logo"
                  alt="Muhammad Awais logo"
                  fill
                  sizes="36px"
                  className="object-contain p-1"
                />
              </div>

              <div>
                <p className="font-display text-[13px] font-semibold text-white">
                  Muhammad{" "}
                  <span className="text-[#4fd2a0]">Awais</span>
                </p>

                <p className="mono-label text-[7px] text-[#4fd2a0]/75">
                  FULL-STACK &amp; MOBILE DEVELOPER
                </p>
              </div>
            </div>

            <p className="text-white/42 text-[10.5px] leading-[1.6] max-w-[290px]">
              I build clean, production-ready digital products with modern
              technologies like React, Next.js, Flutter, and Node.js.
            </p>

            <div className="flex items-center gap-2 mt-2.5 text-[9.5px] text-white/45">
              <MapPin size={10} className="text-[#4fd2a0]" />
              {profile.location}
            </div>

            <div className="flex items-center gap-1.5 mt-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={
                    href.startsWith("http") ||
                    href.startsWith("mailto")
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  className="
                    w-7
                    h-7
                    rounded-full
                    bg-white/[0.03]
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                    text-white/45
                    hover:text-[#4fd2a0]
                    hover:border-[#4fd2a0]/35
                    transition-colors
                  "
                >
                  <Icon size={11} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* EXPLORE */}

          <motion.div variants={staggerItem}>
            <FooterHeading text="Explore" />

            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-2">
                {exploreLeft.map((item) => {
                  const Icon = NAV_ICONS[item.href] ?? Home;

                  return (
                    <li key={item.href}>
                      <FooterLink
                        href={item.href}
                        icon={<Icon size={11} />}
                        label={item.label}
                      />
                    </li>
                  );
                })}
              </ul>

              <ul className="space-y-2">
                {exploreRight.map((item) => {
                  const Icon = NAV_ICONS[item.href] ?? Home;

                  return (
                    <li key={item.href}>
                      <FooterLink
                        href={item.href}
                        icon={<Icon size={11} />}
                        label={item.label}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* WHAT I DO */}

          <motion.div variants={staggerItem}>
            <FooterHeading text="What I Do" />

            <div className="space-y-2.5">
              {services.map((service) => {
                const Icon = getIcon(service.icon);

                return (
                  <motion.div
                    key={service.title}
                    whileHover={{ x: 2 }}
                    className="flex items-start gap-2"
                  >
                    <div
                      className="
                        w-6
                        h-6
                        shrink-0
                        rounded-md
                        border
                        border-[#4fd2a0]/18
                        bg-[#4fd2a0]/[0.04]
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Icon
                        size={11}
                        className="text-[#4fd2a0]"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10.5px] font-medium text-white/72">
                        {service.title}
                      </p>

                      <p className="text-[8.5px] text-white/30 mt-0.5 truncate">
                        {service.tech.slice(0, 3).join(", ")}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* LET'S TALK */}

          <motion.div variants={staggerItem}>
            <FooterHeading text="Let's Talk" />

            <p className="text-[10.5px] leading-[1.6] text-white/42 max-w-[230px]">
              Have a project in mind?
              <br />
              I&apos;d love to hear about it.
            </p>

            {/* LET'S WORK TOGETHER → CONTACT PAGE */}
            <Link
              href="/contact"
              className="
                mt-3
                flex
                items-center
                justify-center
                gap-1.5
                w-full
                rounded-lg
                border
                border-[#4fd2a0]/40
                bg-[#4fd2a0]/[0.02]
                text-[#4fd2a0]
                px-3
                py-2
                text-[10px]
                font-medium
                hover:bg-[#4fd2a0]/[0.06]
                hover:-translate-y-0.5
                transition-all
              "
            >
              Let&apos;s Work Together
              <ArrowUpRight size={11} />
            </Link>

            {/* RESUME */}
            <motion.a
              href={profile.resumeUrl}
              download
              whileHover={{ y: -2 }}
              className="
                flex
                items-center
                gap-2.5
                rounded-lg
                bg-white/[0.025]
                border
                border-white/[0.06]
                p-2.5
                mt-2
                hover:bg-white/[0.05]
                transition-colors
              "
            >
              <div
                className="
                  w-7
                  h-7
                  rounded-md
                  bg-[#4fd2a0]/[0.07]
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <FileText
                  size={11}
                  className="text-[#4fd2a0]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-medium text-white/70">
                  View My Resume
                </p>

                <p className="text-[8px] text-white/28 mt-0.5">
                  Download my complete resume
                </p>
              </div>

              <ArrowUpRight
                size={11}
                className="text-white/30 shrink-0"
              />
            </motion.a>
          </motion.div>
        </RevealStagger>

        {/* ================================================================== */}
        {/* BOTTOM BAR                                                         */}
        {/* ================================================================== */}

        <div
          className="
            relative
            z-10
            mx-4
            md:mx-6
            lg:mx-8
            mb-3
            rounded-xl
            border
            border-white/[0.06]
            bg-white/[0.012]
            px-4
            py-2.5
            grid
            gap-2
            md:grid-cols-3
            items-center
            text-center
          "
        >
          <p className="text-white/25 text-[8.5px] md:text-left">
            © {new Date().getFullYear()} Muhammad Awais. All rights reserved.
          </p>

          <p className="text-white/22 text-[8.5px] italic">
            &ldquo;Code. Build. Ship. Repeat.&rdquo;
          </p>

          <p className="text-white/25 text-[8.5px] flex items-center justify-center md:justify-end gap-1">
            Built with
            <Heart
              size={8}
              className="text-red-400 fill-red-400/40"
            />
            <span className="text-[#4fd2a0]">passion</span>
            &amp; coffee ☕
          </p>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* SMALL COMPONENTS                                                           */
/* -------------------------------------------------------------------------- */

function FooterHeading({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-1.5 mb-3">
      <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0]" />

      <p className="mono-label text-[8.5px] tracking-[0.16em] text-white/65">
        {text}
      </p>
    </div>
  );
}

function FooterLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="
        group
        flex
        items-center
        gap-1.5
        text-[9.5px]
        text-white/38
        hover:text-white/75
        transition-colors
      "
    >
      <span className="text-white/22 group-hover:text-[#4fd2a0] transition-colors">
        {icon}
      </span>

      {label}
    </Link>
  );
}

function Opportunity({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="
          flex
          h-7
          w-7
          shrink-0
          items-center
          justify-center
          rounded-md
          border
          border-[#4fd2a0]/18
          bg-[#4fd2a0]/[0.04]
          text-[#4fd2a0]
        "
      >
        {icon}
      </div>

      <div>
        <p className="text-[10.5px] font-medium text-white/72">
          {title}
        </p>

        <p className="mt-0.5 text-[8.5px] text-white/30">
          {subtitle}
        </p>
      </div>
    </div>
  );
}