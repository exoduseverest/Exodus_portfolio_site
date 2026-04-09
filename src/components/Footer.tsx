export default function Footer() {
  return (
    <footer className="py-8 border-border border-t">
      <div className="flex sm:flex-row flex-col justify-between items-center gap-4 text-muted-foreground text-sm container">
        <p>© {new Date().getFullYear()} Exodus Everest. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="https://github.com/exoduseverest" className="hover:text-primary transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/exoduseverest" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="https://x.com/EXODUSEVEREST" className="hover:text-primary transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
