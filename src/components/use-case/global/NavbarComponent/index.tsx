"use client";

import { useEffect, useState } from "react";

import ImageComponent from "@/components/common/ImageComponent";
import LinkComponent from "@/components/common/LinkComponent";
import SearchBarComponent from "@/components/common/SearchBarComponent";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { MenuIcon } from "lucide-react";
import LanguagesIcon from "./LanguagesIcon";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const NavbarComponent = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const roleFromRedux = useSelector((state: RootState) => state.app.role);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(roleFromRedux || localStorage.getItem("role"));
  }, [roleFromRedux]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed z-50 bg-background shadow-md transition-all duration-200 ease-out border-b left-0 right-0 top-0 rounded-none",
          isScrolled &&
          "lg:rounded-2xl lg:left-8 lg:right-8 lg:top-3 lg:border lg:border-border lg:border-b-0",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-360 items-center gap-4 px-6 transition-all duration-200 ease-out py-3",
            isScrolled && "lg:py-2",
          )}
        >
          <LinkComponent to="/" className="flex items-center gap-2">
            <ImageComponent
              source="/common/logo.png"
              altText="FLX"
              width={96}
              height={32}
              className="h-7 w-auto"
              withContainer={false}
            />
          </LinkComponent>

          <div className="flex grow items-center gap-6">
            <NavigationMenu viewport={false} className="hidden md:flex">
              <NavigationMenuList className="gap-2">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className="px-3 font-medium text-primary"
                  >
                    <LinkComponent to="https://flxarabia.com" newTab>
                      How It Works
                    </LinkComponent>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className="px-3 font-medium text-primary"
                  >
                    <LinkComponent to="https://flxarabia.com" newTab>
                      About Us
                    </LinkComponent>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <SearchBarComponent className="hidden md:block bg-[rgba(244, 247, 246, 1)] max-w-[320px]" />
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <Button size={"icon"} variant={"ghost"}>
              <LanguagesIcon />
            </Button>
            <SignedOut>
              <LinkComponent to="/login">
                <Button>Login / Sign Up</Button>
              </LinkComponent>
            </SignedOut>
            <SignedIn>
              <Button variant="outline">List your space</Button>
              <LinkComponent to={role === "BUYER" ? "/customer/dashboard" : "/business/dashboard"}>
                <Button>Go to Dashboard</Button>
              </LinkComponent>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>

          {/* Mobile Navbar */}
          <Sheet>
            <SheetTrigger className="md:hidden" aria-label="Open menu">
              <MenuIcon className="h-6 w-6 text-primary" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 sm:w-80">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-6 mx-4 flex flex-col gap-6">
                <NavigationMenu viewport={false} className="flex">
                  <NavigationMenuList className="flex flex-col items-start gap-2">
                    <NavigationMenuItem>
                      <NavigationMenuLink asChild className="px-3 text-primary">
                        <LinkComponent to="https://flxarabia.com" newTab>
                          How It Works
                        </LinkComponent>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                      <NavigationMenuLink asChild className="px-3 text-primary">
                        <LinkComponent to="https://flxarabia.com" newTab>About Us</LinkComponent>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
                <SearchBarComponent className="bg-[rgba(244, 247, 246, 1)]" />
                <div className="flex flex-col gap-2">
                  <Button
                    size={"icon"}
                    variant={"ghost"}
                    className="self-start"
                  >
                    <LanguagesIcon />
                  </Button>
                  <Button variant="outline">List your space</Button>
                  <SignedOut>
                    <LinkComponent to="/login">
                      <Button>Login / Sign Up</Button>
                    </LinkComponent>
                  </SignedOut>
                  <SignedIn>
                    <div className="flex items-center gap-2 px-3">
                      <LinkComponent to={role === "BUYER" ? "/customer/dashboard" : "/business/dashboard"}>
                        <Button>Dashboard</Button>
                      </LinkComponent>
                      <UserButton afterSignOutUrl="/" />
                    </div>
                  </SignedIn>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      {/* Spacer to prevent content from being hidden behind the fixed navbar */}
      <div className="h-16">&nbsp;</div>
    </>
  );
};

export default NavbarComponent;
