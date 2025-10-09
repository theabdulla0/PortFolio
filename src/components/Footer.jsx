import { BinaryTextAuto } from "./ui/BinaryTextAuto";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container py-6 text-center text-sm text-muted-foreground">
        © {currentYear} <BinaryTextAuto text="Abdulla" />. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
