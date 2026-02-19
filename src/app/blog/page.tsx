"use client";

import ReactLenis from "lenis/react";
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
            <ReactLenis root>
                <NavbarLayoutFloatingInline
                    navItems={[
                        { name: "Home", id: "/" },
                        { name: "About", id: "about" },
                        { name: "Fragrances", id: "fragrances" },
                        { name: "Testimonials", id: "testimonials" },
                        { name: "FAQ", id: "faq" },
                    ]}
                    brandName="Zapah"
                    button={{ text: "Shop Now", href: "#fragrances" }}
                    className="py-4 px-6 md:px-10 lg:px-14"
                    navItemClassName="text-lg font-medium"
                    buttonClassName="px-6 py-3 text-lg"
                    logoOnClick={null}
                    logoHref="#"
                />

                {isLoading ? (
                    <div className="w-content-width mx-auto py-20 text-center">
                        <p className="text-foreground">Loading posts...</p>
                    </div>
                ) : (
                    <BlogCardOne
                        posts={posts}
                        title="Latest Articles"
                        description="Insights and updates from our team"
                        animationType="slide-up"
                        textboxLayout="default"
                        useInvertedBackground={false}
                        carouselMode="buttons"
                    />
                )}

                <FooterBaseReveal
                    columns={[
                        {
                            title: "Shop",                            items: [
                                { label: "All Fragrances", href: "#fragrances" },
                                { label: "New Arrivals", href: "#products" },
                                { label: "Best Sellers", href: "#products" },
                            ],
                        },
                        {
                            title: "Company",                            items: [
                                { label: "About Us", href: "#about" },
                                { label: "Our Story", href: "#about" },
                                { label: "Contact", href: "#contact" },
                            ],
                        },
                        {
                            title: "Support",                            items: [
                                { label: "FAQ", href: "#faq" },
                                { label: "Shipping", href: "#" },
                                { label: "Returns", href: "#" },
                            ],
                        },
                    ]}
                    copyrightText="© 2024 Zapah. All rights reserved."
                    ariaLabel="Footer Navigation"
                    useInvertedBackground={false}
                    wrapperClassName="mt-10 md:mt-16 lg:mt-24"
                    footerClassName="bg-background py-10"
                />
            </ReactLenis>
        </ThemeProvider>
    );
}
