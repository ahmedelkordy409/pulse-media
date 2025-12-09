import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/sections/footer";
import { FileText, Scale, AlertTriangle, CheckCircle, Clock, Mail, Calendar } from "lucide-react";

const TermsOfService = () => {
  const { t, isRTL } = useLanguage();

  const sections = [
    {
      icon: FileText,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using KemetSoft's website and services, you accept and agree to be bound by the terms and provision of this agreement.",
        "If you do not agree to abide by the above, please do not use this service.",
        "These terms apply to all visitors, users, and others who access or use our services.",
        "We reserve the right to modify these terms at any time without prior notice."
      ]
    },
    {
      icon: Scale,
      title: "Service Description",
      content: [
        "KemetSoft provides software development services including AI solutions, IoT development, SaaS platforms, and Web3 solutions.",
        "We offer custom software development, consulting, and technical support services.",
        "All services are provided on a project basis with specific terms outlined in individual service agreements.",
        "We reserve the right to modify, suspend, or discontinue any service at any time."
      ]
    },
    {
      icon: CheckCircle,
      title: "User Responsibilities",
      content: [
        "Provide accurate and complete information when engaging our services.",
        "Comply with all applicable laws and regulations in your use of our services.",
        "Respect intellectual property rights and not infringe on third-party rights.",
        "Maintain confidentiality of any proprietary information shared during our engagement."
      ]
    },
    {
      icon: AlertTriangle,
      title: "Intellectual Property",
      content: [
        "All intellectual property rights in our services, including software, designs, and methodologies, remain with KemetSoft.",
        "Client-specific deliverables are owned by the client upon full payment.",
        "We retain the right to use general knowledge and experience gained from projects.",
        "Any pre-existing intellectual property remains with its original owner."
      ]
    },
    {
      icon: Clock,
      title: "Payment Terms",
      content: [
        "Payment terms are specified in individual service agreements and project contracts.",
        "Invoices are typically due within 30 days of receipt unless otherwise specified.",
        "Late payments may incur additional charges as specified in the service agreement.",
        "We reserve the right to suspend services for non-payment."
      ]
    },
    {
      icon: AlertTriangle,
      title: "Limitation of Liability",
      content: [
        "KemetSoft's liability is limited to the amount paid for the specific service in question.",
        "We are not liable for indirect, incidental, or consequential damages.",
        "Our services are provided 'as is' without warranties of any kind.",
        "Clients are responsible for ensuring our solutions meet their specific requirements."
      ]
    }
  ];

  const serviceTypes = [
    {
      title: "AI Solutions",
      description: "Machine learning, artificial intelligence, and data analytics services with custom development and implementation."
    },
    {
      title: "IoT Development",
      description: "Internet of Things solutions, smart device development, and connected system architecture."
    },
    {
      title: "SaaS Platforms",
      description: "Software as a Service platform development, cloud-based solutions, and scalable web applications."
    },
    {
      title: "Web3 Solutions",
      description: "Blockchain development, smart contracts, decentralized applications, and cryptocurrency integrations."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            These terms govern your use of KemetSoft's services and website. Please read them carefully before engaging with our services.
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

          {/* Service Types */}
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {serviceTypes.map((service, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Important Notices */}
          <div className="mt-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Important Notices</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-amber-100">
                  <strong>Project Scope:</strong> All project details, timelines, and deliverables must be clearly defined in written service agreements.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-amber-100">
                  <strong>Confidentiality:</strong> We maintain strict confidentiality regarding all client information and project details.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-amber-100">
                  <strong>Quality Assurance:</strong> We provide quality assurance and testing services as part of our development process.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-8 bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
              <div>
                <h3 className="font-semibold mb-2">Legal Inquiries</h3>
                <p>For legal questions or concerns regarding these terms, please contact us at:</p>
                <div className="mt-2 space-y-1">
                  <p>Email: hello@kemetsoft.io</p>
                  <p>Website: https://kemetsoft.io</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Service Inquiries</h3>
                <p>For questions about our services or to discuss a project, please contact us through our website or email.</p>
                <div className="mt-2">
                  <p>We typically respond within 24 hours during business days.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Governing Law */}
          <div className="mt-8 bg-blue-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
            <p className="text-gray-700 mb-4">
              These terms are governed by and construed in accordance with the laws of Egypt. Any disputes arising from these terms or our services will be subject to the exclusive jurisdiction of the courts of Egypt.
            </p>
            <p className="text-gray-600 text-sm">
              If any provision of these terms is found to be unenforceable, the remaining provisions will remain in full force and effect.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;
