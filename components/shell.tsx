import Link from "next/link";

export function Shell({
  current,
  children,
}: {
  current: "desk" | "client";
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bar">
        <Link className="word" href="/">
          Firm
        </Link>
        <nav>
          <Link href="/" aria-current={current === "desk" ? "page" : undefined}>
            Desk
          </Link>
          <Link href="/q/northline" aria-current={current === "client" ? "page" : undefined}>
            Client link
          </Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
}
