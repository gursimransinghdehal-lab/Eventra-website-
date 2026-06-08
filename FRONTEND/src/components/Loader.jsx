const Loading=()=>{


  return (
    <div className="flex justify-center items-center py-16">
      <div className="flex items-center gap-3">
        <div className="w-4 h-4 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <div className="w-4 h-4 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <div className="w-4 h-4 bg-zinc-400 rounded-full animate-bounce" />
      </div>
    </div>
  );
}
export default Loading;