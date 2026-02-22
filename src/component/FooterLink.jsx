export default function FooterLink({ title, links }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-white font-semibold mb-6 text-lg tracking-wider">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              aria-label={link.text}
              className="text-neutral-400 hover:text-orange-500 transition-colors duration-300 text-sm font-medium"
            >
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
