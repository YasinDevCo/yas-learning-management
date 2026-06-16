import Link from "next/link";

const footerLins = ["About", "Privacy Policy", "Licensing", "Contact"];

const Footer = () => {
  return (
    <div className="bg-customgreys-secondarybg bottom-0 w-full py-8 mt-10 text-center text-sm">
    
      <div className="mb-2">
        {footerLins.map((item) => (
          <Link
            key={item}
            href={`/${item.toLowerCase().replace(" ", "-")}`}
            className="text-primary-500 mx-2"
          >
            {item}
          </Link>
        ))}
      </div>
        <p className="text-sm text-customgreys-dirtyGrey">
        ساخته‌شده با ❤️ توسط YasinDevCo{" "}
      </p>
    </div>
  );
};

export default Footer;
