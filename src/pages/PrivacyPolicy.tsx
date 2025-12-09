import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";
import { Shield, Lock, Eye, Database, Globe, Mail, Phone, Calendar, Cookie } from "lucide-react";

const PrivacyPolicy = () => {
  const { t, isRTL } = useLanguage();

  const sections = [
    {
      icon: Shield,
      title: "Information We Collect",
      content: [
        "Personal Information: Name, email address, phone number, company information when you contact us or use our services.",
        "Technical Information: IP address, browser type, device information, and website usage data.",
        "Communication Data: Records of our communications with you, including emails and support requests.",
        "Service Data: Information related to the software development services we provide to you."
      ]
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: [
        "To provide and improve our software development services.",
        "To communicate with you about our services, projects, and updates.",
        "To process payments and manage billing for our services.",
        "To comply with legal obligations and protect our rights."
      ]
    },
    {
      icon: Eye,
      title: "Information Sharing",
      content: [
        "We do not sell, trade, or rent your personal information to third parties.",
        "We may share information with trusted service providers who assist us in operating our business.",
        "We may disclose information when required by law or to protect our rights and safety.",
        "We may share information with your consent for specific purposes."
      ]
    },
    {
      icon: Database,
      title: "Data Security",
      content: [
        "We implement appropriate technical and organizational measures to protect your data.",
        "We use encryption and secure protocols for data transmission and storage.",
        "We regularly review and update our security practices.",
        "We limit access to personal information to authorized personnel only."
      ]
    },
    {
      icon: Globe,
      title: "International Data Transfers",
      content: [
        "Your information may be transferred to and processed in countries other than your own.",
        "We ensure appropriate safeguards are in place for international transfers.",
        "We comply with applicable data protection laws in all jurisdictions where we operate.",
        "We maintain the same level of protection regardless of where your data is processed."
      ]
    },
    {
      icon: Cookie,
      title: "Cookies and Tracking Technologies",
      content: [
        "We use cookies and similar technologies to enhance your browsing experience and analyze website traffic.",
        "Necessary cookies are essential for the website to function and cannot be disabled.",
        "Analytics cookies help us understand how visitors interact with our website.",
        "Marketing cookies are used to display relevant advertisements and track campaign effectiveness.",
        "Functional cookies enable enhanced features and remember your preferences.",
        "You can manage your cookie preferences through our cookie consent banner."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how KemetSoft collects, uses, and protects your personal information.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Last updated: January 1, 2024
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Contact: hello@kemetsoft.io
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {sections.map((section, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                </div>
                <ul className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Additional Information */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
            <p className="text-blue-100 mb-6">
              You have the right to access, update, or delete your personal information. You can also object to certain processing activities or request data portability.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Contact Us</h3>
                <p className="text-blue-100 text-sm">
                  If you have any questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="mt-2 space-y-1 text-sm">
                  <p>Email: hello@kemetsoft.io</p>
                  <p>Website: https://kemetsoft.io</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Updates to This Policy</h3>
                <p className="text-blue-100 text-sm">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </div>
            </div>
          </div>

          {/* Legal Compliance */}
          <div className="mt-8 bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Legal Compliance</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
              <div>
                <h3 className="font-semibold mb-2">GDPR Compliance</h3>
                <p>We comply with the General Data Protection Regulation (GDPR) and respect your privacy rights under EU law.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">CCPA Compliance</h3>
                <p>We comply with the California Consumer Privacy Act (CCPA) and respect the privacy rights of California residents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
