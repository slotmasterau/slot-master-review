import { Helmet } from "react-helmet-async";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <Helmet>
        <title>Terms of Service - Slot Master AU</title>
        <meta name="description" content="Terms of Service for Slot Master AU. Guidelines for using our platform." />
      </Helmet>

      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Terms of Service</h1>
        
        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-muted-foreground">
          <p>Last Updated: February 01, 2026</p>

          <h2>1. Agreement to Terms</h2>
          <p>By accessing our Website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>

          <h2>2. Use License</h2>
          <p>Permission is granted to temporarily download one copy of the materials on Slot Master AU's website for personal, non-commercial transitory viewing only.</p>

          <h2>3. Disclaimer</h2>
          <p>The materials on Slot Master AU's website are provided on an 'as is' basis. Slot Master AU makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

          <h2>4. Limitations</h2>
          <p>In no event shall Slot Master AU or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Slot Master AU's website.</p>

          <h2>5. 18+ Only</h2>
          <p>Slot Master AU is strictly for individuals aged 18 and over. By using this website, you represent and warrant that you are at least 18 years of age.</p>

          <h2>6. Governing Law</h2>
          <p>These terms and conditions are governed by and construed in accordance with the laws of Australia and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
        </div>
      </div>
    </div>
  );
}
