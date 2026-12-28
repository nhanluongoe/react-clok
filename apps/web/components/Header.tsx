import Link from "next/link";
import { AiFillGithub } from "react-icons/ai";

/** Lies on top of the hero, whose right half is dark on large screens. */
export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10 lg:py-8">
        <span className="text-lg font-semibold tracking-tight">React Clok</span>
        <Link
          href="https://github.com/nhanluongoe/react-clok"
          aria-label="React Clok on GitHub"
          className="rounded-full outline-offset-4 outline-current focus-visible:outline focus-visible:outline-2 lg:text-paper"
        >
          <AiFillGithub className="text-3xl" />
        </Link>
      </div>
    </header>
  );
}
