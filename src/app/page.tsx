import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-4xl font-extrabold mb-6 text-indigo-700">
        Welcome to Anfal Home 🚀
      </h2>
      <Image
        src="/anfal.jpg"
        alt="Front Banner"
        width={400}
        height={200}
        className="rounded-xl shadow-xl"
      />
      <p className="mt-6 text-lg text-gray-700 max-w-xl">
        This is a clean Next.js 15 project built with TypeScript and Tailwind CSS.
        The design is minimal and uses a sidebar layout.
      </p>
    </div>
  );
};

export default Home;
