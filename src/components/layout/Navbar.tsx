import PillNav from "./PillNav";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <PillNav
      logo="" // Text fallback will be used
      logoAlt="Kushal Sai"
      items={navLinks}
      baseColor="#000"
      pillColor="transparent"
      hoveredPillTextColor="#000"
      pillTextColor="#888"
      activeHref="" // Optional: could implement scroll spy to update this
      initialLoadAnimation={true}
    />
  );
};

export default Navbar;
