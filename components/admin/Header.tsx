import { Bell, Search, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="bg-slate-50 backdrop-blur-md shadow-sm px-7 py-4 text-white z-5 fixed w-full right-0 top-0 flex items-center md:pl-62.5">
      <section className="grow flex items-center gap-4">
        <Menu size={19} className="sm:hidden text-[#6F778E]"/>
        <p className="text-[#6366F1] font-bold text-xl">Inventory Pro</p>
      </section>
      <section className="flex items-center gap-6">
        <div className="w-50 hidden border rounded-full border-[#6F778E]/20 items-center gap-2 px-3 py-2 bg-[#F2EFFF] font-semibold md:flex">
          <Search size={14} className="text-[#6F778E]" />
          <input
            type="text"
            placeholder="Search Inventory"
            className="w-full text-black text-sm font-medium focus:outline-0"
          ></input>
        </div>
        <Bell size={21} className="text-[#6F778E]" strokeWidth={2} />
        <Search
          size={21}
          className="text-[#6F778E] md:hidden"
          strokeWidth={2}
        />
      </section>
    </header>
  );
}
