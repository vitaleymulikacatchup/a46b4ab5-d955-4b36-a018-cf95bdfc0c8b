"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import { useProductCatalog } from "@/hooks/useProductCatalog";
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';

export default function ShopPage() {
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });
    
    const footerColumns = [
        { title: "Shop", items: [{ label: "All Fragrances", href: "/shop" }, { label: "New Arrivals", href: "/shop" }, { label: "Best Sellers", href: "/shop" }] },
        { title: "Company", items: [{ label: "About Us", href: "/#about" }, { label: "Our Story", href: "/#about" }, { label: "Contact", href: "/#contact" }] },
        { title: "Support", items: [{ label: "FAQ", href: "/#faq" }, { label: "Shipping", href: "#" }, { label: "Returns", href: "#" }] }
    ];

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="directional-hover"
                defaultTextAnimation="reveal-blur"
                borderRadius="pill"
                contentWidth="mediumSmall"
                sizing="large"
                background="noiseDiagonalGradient"
                cardStyle="gradient-mesh"
                primaryButtonStyle="flat"
                secondaryButtonStyle="layered"
                headingFontWeight="semibold"
            >
                <div id="nav" data-section="nav">
                    <NavbarLayoutFloatingInline
                        navItems={[{ name: "Home", id: "/" }, { name: "About", id: "/#about" }, { name: "Products", id: "/#products" }, { name: "Contact", id: "/#contact" }]}
                        brandName="Zapah"
                        button={{ text: "Cart", onClick: () => {} }}
                        className="py-4 px-6 md:px-10 lg:px-14"
                        navItemClassName="text-lg font-medium"
                        buttonClassName="px-6 py-3 text-lg"
                        logoHref="/"
                    />
                </div>
                <main className="min-h-screen flex items-center justify-center pt-20">
                    <p className="text-foreground">Loading products...</p>
                </main>
                <div id="footer" data-section="footer">
                    <FooterBaseReveal
                       columns={footerColumns}
                       copyrightText="© 2024 Zapah. All rights reserved."
                       ariaLabel="Footer Navigation"
                       wrapperClassName="mt-10 md:mt-16 lg:mt-24"
                       footerClassName="bg-background py-10"
                    />
                </div>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="directional-hover"
            defaultTextAnimation="reveal-blur"
            borderRadius="pill"
            contentWidth="mediumSmall"
            sizing="large"
            background="noiseDiagonalGradient"
            cardStyle="gradient-mesh"
            primaryButtonStyle="flat"
            secondaryButtonStyle="layered"
            headingFontWeight="semibold"
        >
            <div id="nav" data-section="nav">
                <NavbarLayoutFloatingInline
                    navItems={[{ name: "Home", id: "/" }, { name: "About", id: "/#about" }, { name: "Products", id: "/#products" }, { name: "Contact", id: "/#contact" }]}
                    brandName="Zapah"
                    button={{ text: "Cart", onClick: () => {} }}
                    className="py-4 px-6 md:px-10 lg:px-14"
                    navItemClassName="text-lg font-medium"
                    buttonClassName="px-6 py-3 text-lg"
                    logoHref="/"
                />
            </div>
            <div id="product-catalog" data-section="product-catalog">
                <ProductCatalog
                    layout="page"
                    products={products}
                    searchValue={search}
                    onSearchChange={setSearch}
                    searchPlaceholder="Search products..."
                    filters={filters}
                    emptyMessage="No products found"
                />
            </div>
            <div id="footer" data-section="footer">
                <FooterBaseReveal
                   columns={footerColumns}
                   copyrightText="© 2024 Zapah. All rights reserved."
                   ariaLabel="Footer Navigation"
                   wrapperClassName="mt-10 md:mt-16 lg:mt-24"
                   footerClassName="bg-background py-10"
                />
            </div>
        </ThemeProvider>
    );
}
