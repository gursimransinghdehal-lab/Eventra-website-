// const SectionHeader = ({ title, desc, mainClass }) => {
//   return (
//     <div className={`dashboard-header px-10 ${mainClass}`}>
//       <h1 className="text-xl md:text-3xl font-semibold">{title}</h1>
//       {desc && <p className="text-zinc-400 text-sm mt-1">{desc}</p>}
//     </div>
//   );
// };

// export default SectionHeader;




const SectionHeader = ({ title, desc, mainClass }) => {
  return (
    <div className={`dashboard-header ${mainClass}`}>
      <h1 className="text-xl md:text-3xl font-semibold">{title}</h1>
      {desc && <p className="text-zinc-400 text-sm mt-1">{desc}</p>}
    </div>
  );
};

export default SectionHeader;
