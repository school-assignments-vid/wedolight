import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col max-w-2/4 gap-6 h-full justify-center">
        <h1 className="text-8xl font-black">
          light in a <span className="text-brand">box</span>
        </h1>
        <p className="pl-2 text-xl font-medium">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <p className="pl-2 text-xl font-medium">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident, sunt in culpa qui officia deserunt mollit anim id est
          laborum.
        </p>
      </div>
      <div className="absolute bottom-12 right-42">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-radial from-white/60 to-transparent blur-3xl rounded-full size-196 animate-pulse" />
        <div className="relative transition-transform duration-700 hover:scale-110 hover:-rotate-3">
          <Image src={"/square.png"} width={281} height={274} alt={"square"} />
        </div>
      </div>
    </>
  );
}
