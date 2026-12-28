import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-8 gap-y-3 px-6 py-10 text-sm text-muted lg:px-10">
      <span>
        Built by{" "}
        <Link className="text-link" href="https://nhanluong.dev">
          Nhan Luong
        </Link>{" "}
        with 🍠
      </span>
      <span className="flex gap-6">
        <Link
          className="text-link"
          href="https://github.com/nhanluongoe/react-clok#props"
        >
          All props
        </Link>
        <Link
          className="text-link"
          href="https://www.npmjs.com/package/react-clok"
        >
          npm
        </Link>
      </span>
    </footer>
  );
}
