import Link from 'next/link';

export default function NotFound() {
  return <main className="wrap simple-page"><h1>Page not found</h1><p>This kite flew away.</p><Link className="btn-primary" href="/">Go home</Link></main>;
}
