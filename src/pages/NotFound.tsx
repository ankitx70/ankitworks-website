import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSeo } from '@/lib/useSeo';

export default function NotFound() {
  useSeo({
    title: 'Page Not Found — AnkitWorks',
    description: 'The page you are looking for does not exist.',
    path: '/404',
  });

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[140px]" />
      <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="font-display text-[6rem] font-bold leading-none text-lime sm:text-[9rem]"
        >
          404
        </motion.p>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tightest text-paper sm:text-4xl">
          This Page Wandered Off-Brand.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you
          back to something useful.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center rounded-full bg-lime px-8 py-3.5 font-display text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(199,255,94,0.45)]"
          >
            Back To Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full px-8 py-3.5 font-display text-sm font-semibold text-paper ring-1 ring-white/25 transition-all duration-300 hover:text-lime hover:ring-lime"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
