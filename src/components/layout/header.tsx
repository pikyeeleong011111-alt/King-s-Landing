import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold font-headline sm:inline-block text-lg">
              888KING
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/#games"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Games
            </Link>
            <Link
              href="/#promotions"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Promotions
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              About Us
            </Link>
            <Link
              href="/#contact-us"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Contact Us
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost">Log In</Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Sign Up Now
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
