import "../lib/fontawesome";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/sashi-does", icon: faGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sashihere", icon: faLinkedin },
  { label: "X", href: "https://x.com/sashi_on_top", icon: faXTwitter },
];

export default function Profile() {
  return (
    <section className="flex flex-col items-center pt-24 pb-12 text-center">
      <Image
        src="/profile.png"
        width={72}
        height={72}
        alt="Marani Sashi Warddhan"
        priority
        className="h-[72px] w-[72px] rounded-full border border-neutral-800"
      />
      <h1 className="mt-5 text-3xl font-semibold text-white">Marani Sashi Warddhan</h1>
      <p className="mt-1 text-neutral-500">AI Engineer Intern at Calibo</p>

      <p className="mt-5 italic leading-relaxed text-neutral-400">
        struggling between the life I want and the life I&rsquo;m supposed to settle for...
      </p>

      <div className="mt-6 flex justify-center gap-5">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="text-xl text-neutral-500 transition hover:text-amber-400"
          >
            <FontAwesomeIcon icon={s.icon} />
          </a>
        ))}
      </div>
    </section>
  );
}
