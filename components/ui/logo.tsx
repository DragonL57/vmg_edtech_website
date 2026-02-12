import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="VMG">
      <Image
        src="/images/VMG-TESOL.png"
        alt="VMG TESOL Logo"
        width={160}
        height={48}
        className="object-contain"
        priority
      />
    </Link>
  );
}
