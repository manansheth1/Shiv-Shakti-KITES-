import type { Metadata } from 'next';
import './globals.css';
import { ChatWidget } from '@/components/chat-widget';
import { SiteHeader, SiteFooter } from '@/components/site-shell';
export const metadata: Metadata = { metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'), title:{default:'Shiv Shakti Kites | Surendranagar',template:'%s | Shiv Shakti Kites'}, description:'Shop colourful paper kites, designer kites, decorative kites and Uttarayan festival accessories from Shiv Shakti Kites, Surendranagar, Gujarat.', openGraph:{title:'Shiv Shakti Kites',description:'Colour your sky this Uttarayan 2027.',type:'website',images:['/logo.png']} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SiteHeader/>{children}<SiteFooter/><ChatWidget/></body></html>}
