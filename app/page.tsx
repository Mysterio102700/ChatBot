import Playground from "./playground";

export default function Home() {
  return (
    <div className="flex flex-col gap-3 w-full h-full">
      <div className="h-14 w-ful rounded-sm p-4 flex items-center font-valorant font-bold text-2xl glass">
        REMANTH
      </div>
      <div className="flex-1 overflow-hidden">
        <Playground/>
      </div>
    </div>
  );
}
