import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Legal = ({ title, children }) => (
  <div className="bg-ink1 min-h-screen pt-[68px]">
    <section className="mx-auto max-w-[820px] px-5 md:px-10 py-20 md:py-28">
      <Link to="/" className="inline-flex items-center gap-2 text-fog hover:text-mist text-sm mb-8 transition-colors"><ArrowLeft size={15} /> Back to home</Link>
      <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-mist">{title}</h1>
      <div className="mt-4 inline-block text-xs px-3 py-1.5 rounded-full bg-ink2 border border-white/15 text-fog">Draft — final legal text to be reviewed &amp; approved by Rudra Globe.</div>
      <div className="mt-10 space-y-6 text-fog leading-relaxed">{children}</div>
    </section>
  </div>
);

export function Privacy() {
  return (
    <Legal title="Privacy Policy">
      <p>This Privacy Policy explains how Rudra Globe ("we", "us") handles information you share through this website, including via our contact and quote forms.</p>
      <p><strong className="text-mist">Information we collect.</strong> When you submit a form we collect the details you provide — such as your name, company, email, phone number and message — solely to respond to your enquiry.</p>
      <p><strong className="text-mist">How we use it.</strong> We use your information to respond to enquiries, prepare quotes and communicate about trade and logistics services. We do not sell your personal information.</p>
      <p><strong className="text-mist">Data retention.</strong> Enquiries are stored securely and retained only as long as necessary to serve your request.</p>
      <p><strong className="text-mist">Contact.</strong> For any privacy request, email rudraglobeltr@gmail.com.</p>
    </Legal>
  );
}

export function Terms() {
  return (
    <Legal title="Terms & Conditions">
      <p>These Terms govern your use of the Rudra Globe website. By using this site you agree to these Terms.</p>
      <p><strong className="text-mist">Use of the website.</strong> Content on this site is provided for general information about our export, import and logistics services and does not constitute a binding offer.</p>
      <p><strong className="text-mist">Enquiries &amp; quotes.</strong> Submitting a form is a request for information; a formal engagement begins only upon written confirmation from Rudra Globe.</p>
      <p><strong className="text-mist">Intellectual property.</strong> The Rudra Globe name, logo and content are the property of Rudra Globe.</p>
      <p><strong className="text-mist">Contact.</strong> Questions about these Terms can be sent to rudraglobeltr@gmail.com.</p>
    </Legal>
  );
}
