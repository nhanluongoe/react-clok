import Link from "next/link";
import { AiFillGithub } from "react-icons/ai";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
      <h1 className="text-xl font-semibold tracking-tight">React Clok</h1>
      <Link
        href="https://github.com/nhanluongoe/react-clok"
        aria-label="React Clok on GitHub"
        className="rounded-full outline-offset-4 outline-accent transition-colors hover:text-accent"
      >
        <AiFillGithub className="text-3xl" />
      </Link>
    </header>
  );
}
