
"use client"

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import React from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);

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
              href="/about"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Contact Us
            </Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
            <div className="md:hidden flex items-center space-x-2">
                <Link href="https://heylink.me/truspin" target="_blank">
                    <Button variant="ghost" size="sm">Log In</Button>
                </Link>
                <Link href="https://heylink.me/truspin" target="_blank">
                    <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Sign Up
                    </Button>
                </Link>
            </div>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] md:hidden">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-4 border-b">
                        <h2 className="text-lg font-semibold">Menu</h2>
                        <SheetClose asChild>
                            <Button variant="ghost" size="icon">
                                <X className="h-6 w-6" />
                            </Button>
                        </SheetClose>
                    </div>
                    <nav className="flex flex-col gap-4 p-4 text-lg">
                    <SheetClose asChild>
                        <Link href="/#games" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Games
                        </Link>
                    </SheetClose>
                    <SheetClose asChild>
                        <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        About Us
                        </Link>
                    </SheetClose>
                    <SheetClose asChild>
                        <Link href="/contact" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Contact Us
                        </Link>
                    </SheetClose>
                    </nav>
                </div>
                </SheetContent>
            </Sheet>
        </div>


        <div className="hidden md:flex flex-1 items-center justify-end space-x-2">
            <Link href="https://heylink.me/truspin" target="_blank">
                <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="https://heylink.me/truspin" target="_blank">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Sign Up Now
                </Button>
            </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
