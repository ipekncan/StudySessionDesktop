import Image from "next/image";
import Navigator from "./components/Navigator";
import MonthlyCalendar from "./components/MonthlyCalendar";


export default function Home() {
  

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
    <Navigator />
    <br></br>
    <main className="w-full max-w-3xl pt-10 px-16 bg-white dark:bg-black">
      <h1 className="max-w-3xl text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
        Welcome to Fig Jam <br />- The Ultimate Studying and Planning Env
      </h1>
      <MonthlyCalendar />
    </main>
</div>
  );
}
