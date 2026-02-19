"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { useBlogPosts } from "@/hooks/useBlogPosts";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';

export default function BlogPage() {
    const { posts, isLoading } = useBlogPosts();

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
                    button={{ text: "Shop Now", href: "/shop" }}
                    className="py-4 px-6 md:px-10 lg:px-14"
                    navItemClassName="text-lg font-medium"
                    buttonClassName="px-6 py-3 text-lg"
                    logoHref="/"
                />
            </div>
            <main>
                {isLoading ? (
                    <div className="w-content-width mx-auto py-20 text-center">
                        <p className="text-foreground">Loading posts...</p>
                    </div>
                ) : (
                    <div id="blog" data-section="blog">
                        <BlogCardOne
                            blogs={posts}
                            title="Latest Articles"
                            description="Insights and updates from our team"
                            animationType="slide-up"
                            textboxLayout="default"
                            useInvertedBackground={false}
                            carouselMode="buttons"
                        />
                    </div>
                )}
            </main>
            <div id="footer" data-section="footer">
                <FooterBaseReveal
                    columns={[
                        { title: "Shop", items: [{ label: "All Fragrances", href: "/shop" }, { label: "New Arrivals", href: "/shop" }, { label: "Best Sellers", href: "/shop" }] },
                        { title: "Company", items: [{ label: "About Us", href: "/#about" }, { label: "Our Story", href: "/#about" }, { label: "Contact", href: "/#contact" }] },
                        { title: "Support", items: [{ label: "FAQ", href: "/#faq" }, { label: "Shipping", href: "#" }, { label: "Returns", href: "#" }] }
                    ]}
                    copyrightText="© 2024 Zapah. All rights reserved."
                    ariaLabel="Footer Navigation"
                    wrapperClassName="mt-10 md:mt-16 lg:mt-24"
                    footerClassName="bg-background py-10"
                />
            </div>
        </ThemeProvider>
    );
}
