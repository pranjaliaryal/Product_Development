import HeroSection from "@/components/HeroSection";
import Link from "next/link";

const highlights = [
  {
    icon: "🤖",
    title: "AI-First Approach",
    desc: "We integrate artificial intelligence at the core of every solution we build.",
  },
  {
    icon: "⚡",
    title: "Fast Delivery",
    desc: "Agile development process ensures your project is delivered on time.",
  },
  {
    icon: "🔒",
    title: "Secure & Reliable",
    desc: "Enterprise-grade security practices to keep your data safe.",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* About Section */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-4">
            Who We Are
          </h2>
          <p className="text-muted max-w-2xl mx-auto mb-12">
            PraSouls (Pranjali&apos;s Solutions) is a startup company that provides
            AI-powered software solutions to different industries. We help
            businesses automate processes, gain insights from data, and build
            intelligent applications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-secondary mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 mb-8">
            Let us help you build the next generation of AI-powered solutions
            for your business.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary font-medium px-8 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
