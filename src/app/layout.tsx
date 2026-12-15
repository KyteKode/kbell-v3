import type { Metadata } from "next";
import { Commissioner } from "next/font/google";

const comissioner = Commissioner({
    subsets: ["latin"]
});

export const metadata: Metadata = {
    title: "Kyte Bell",
    description: "Website used to track time until class ends and other info"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${comissioner.className}`}>
            <body>{children}</body>
        </html>
    );
}
