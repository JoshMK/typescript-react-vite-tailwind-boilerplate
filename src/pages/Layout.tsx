import { type ReactNode } from "react";
import Navigation from "../components/Navigation";
import { useLocation } from "react-router-dom";
import { titleCase } from "../utils/titlecase";

interface LayoutProps {
    children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    const { pathname } = useLocation();
    //i18n for translation here in a real app
    const title = pathname === "/" ? "Home" : titleCase(location.pathname);

    return (
        <div className="bg-gray-50">
            <Navigation />
            <main className="container mx-auto px-4 py-8">
                <div className="flex min-h-screen flex-col items-center justify-center">
                    <h1 className="mb-4 text-4xl font-bold">{title}</h1>
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
