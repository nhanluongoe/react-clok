import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 text-center text-sm text-muted">
      Built by{" "}
      <Link className="text-link" href="https://nhanluong.dev">
        Nhan Luong
      </Link>{" "}
      with 🍠
    </footer>
  );
}
