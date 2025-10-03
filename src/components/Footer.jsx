const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container py-6 text-center text-sm text-muted-foreground">
        © {currentYear} Your Name. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
