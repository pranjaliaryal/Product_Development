import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Contact Us
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            Have a project in mind? Fill out the form below and our team will
            get back to you as soon as possible.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
