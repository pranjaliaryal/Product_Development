import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-secondary to-primary text-white">
      <div className="max-w-6xl mx-auto px-4 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          AI-Powered Software
          <br />
          <span className="text-accent">Solutions</span>
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
          PraSouls delivers cutting-edge AI solutions tailored to your industry.
          From intelligent automation to data-driven insights, we help businesses
          thrive in the digital age.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/solutions"
            className="bg-accent hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Our Solutions
          </Link>
          <Link
            href="/contact"
            className="border border-white/30 hover:bg-white/10 text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
