import { Helmet } from "react-helmet-async";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>Privacy Policy - Slot Master AU</title>
        <meta name="description" content="Privacy Policy for Slot Master AU. Learn how we handle your data." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-muted-foreground">
          <p>Last Updated: February 01, 2026</p>

          <h2>1. Introduction</h2>
          <p>Welcome to Slot Master AU. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.</p>

          <h2>2. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on the Website or otherwise contacting us.</p>

          <h2>3. How We Use Your Information</h2>
          <p>We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>

          <h2>4. Cookies and Similar Technologies</h2>
          <p>We may use cookies and similar tracking technologies to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.</p>

          <h2>5. Your Privacy Rights</h2>
          <p>In some regions (like the EEA and UK), you have certain rights under applicable data protection laws. These may include the right (i) to request access and obtain a copy of your personal information, (ii) to request rectification or erasure; (iii) to restrict the processing of your personal information; and (iv) if applicable, to data portability.</p>

          <h2>6. Contact Us</h2>
          <p>If you have questions or comments about this policy, you may email us at support@slotmasterau.com.</p>
        </div>
      </div>
    </div>
  );
}
