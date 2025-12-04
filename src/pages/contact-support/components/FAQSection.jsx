import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Questions', icon: 'HelpCircle' },
    { id: 'shipping', label: 'Shipping & Delivery', icon: 'Package' },
    { id: 'customs', label: 'Customs & Documentation', icon: 'FileText' },
    { id: 'pricing', label: 'Pricing & Billing', icon: 'DollarSign' },
    { id: 'tracking', label: 'Tracking & Updates', icon: 'MapPin' }
  ];

  const faqs = [
    {
      id: 1,
      category: 'shipping',
      question: "What are your standard shipping times for international freight?",
      answer: "Standard international shipping times vary by destination and service type:\n\n• Air Freight: 3-7 business days for most destinations\n• Ocean Freight: 15-45 days depending on route\n• Express Services: 1-3 business days to major cities\n\nActual transit times depend on customs clearance, origin/destination ports, and service level selected. We provide detailed estimates during the quote process."
    },
    {
      id: 2,
      category: 'shipping',
      question: "Do you handle oversized or specialized cargo?",
      answer: "Yes, we specialize in handling various cargo types including:\n\n• Heavy machinery and industrial equipment\n• Temperature-controlled pharmaceuticals\n• Hazardous materials (with proper certification)\n• Oversized construction materials\n• High-value electronics and technology\n\nOur team conducts detailed assessments to ensure proper handling, documentation, and compliance for specialized shipments."
    },
    {
      id: 3,
      category: 'customs',
      question: "What documents are required for international shipping?",
      answer: "Standard documentation requirements include:\n\n• Commercial Invoice\n• Packing List\n• Bill of Lading or Air Waybill\n• Certificate of Origin\n• Export/Import Licenses (if applicable)\n• Insurance Certificate\n\nSpecific requirements vary by country and commodity. Our customs specialists provide detailed checklists and assist with documentation preparation for your specific shipment."
    },
    {
      id: 4,
      category: 'customs',
      question: "How do you handle customs clearance?",
      answer: "We provide comprehensive customs brokerage services:\n\n• Pre-clearance documentation review\n• Duty and tax calculation\n• Direct communication with customs authorities\n• Compliance verification\n• Issue resolution and appeals\n\nOur licensed customs brokers have expertise in regulations across 150+ countries and work proactively to prevent delays."
    },
    {
      id: 5,
      category: 'pricing',
      question: "How is freight pricing calculated?",
      answer: "Freight pricing considers multiple factors:\n\n• Weight and dimensions of cargo\n• Origin and destination locations\n• Service type (air, ocean, express)\n• Shipping speed requirements\n• Insurance coverage\n• Additional services (packaging, customs, etc.)\n\nWe provide transparent, itemized quotes with no hidden fees. Volume discounts are available for regular shippers."
    },
    {
      id: 6,
      category: 'pricing',
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods for your convenience:\n\n• Wire Transfer (preferred for international)\n• Credit Cards (Visa, MasterCard, Amex)\n• ACH/Direct Debit\n• Letter of Credit\n• Net 30 terms (for approved accounts)\n\nPayment terms can be discussed during account setup based on shipping volume and credit approval."
    },
    {
      id: 7,
      category: 'tracking',
      question: "How can I track my shipment?",
      answer: "We offer multiple tracking options:\n\n• Online Portal: Real-time tracking with detailed milestone updates\n• Mobile App: Push notifications for status changes\n• Email Alerts: Automated updates at key checkpoints\n• SMS Notifications: Critical updates sent to your phone\n• API Integration: Direct data feed to your systems\n\nYou'll receive a tracking number immediately upon shipment booking."
    },
    {
      id: 8,
      category: 'tracking',
      question: "What happens if my shipment is delayed?",
      answer: "In case of delays, we:\n\n• Proactively notify you of any issues\n• Investigate the cause immediately\n• Provide updated delivery estimates\n• Work with carriers to expedite resolution\n• Offer alternative routing if necessary\n\nOur 24/7 support team is available to address concerns and provide regular updates until delivery is completed."
    }
  ];

  const filteredFAQs = selectedCategory === 'all' 
    ? faqs 
    : faqs?.filter(faq => faq?.category === selectedCategory);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-spacing bg-muted">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find quick answers to common questions about our services, shipping processes, and support.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                selectedCategory === category?.id
                  ? 'bg-accent text-accent-foreground shadow-md'
                  : 'bg-card text-foreground hover:bg-muted-foreground/10'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              {category?.label}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFAQs?.map((faq, index) => (
            <div
              key={faq?.id}
              className="card-elevated overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-foreground pr-4">
                  {faq?.question}
                </h3>
                <Icon
                  name={openIndex === index ? "ChevronUp" : "ChevronDown"}
                  size={24}
                  color="var(--color-accent)"
                  className="flex-shrink-0"
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="pt-4 border-t border-border">
                    <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {faq?.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-md font-semibold hover:opacity-90 transition-all">
              <Icon name="MessageSquare" size={20} />
              Start Live Chat
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-accent text-accent rounded-md font-semibold hover:bg-accent hover:text-accent-foreground transition-all">
              <Icon name="Mail" size={20} />
              Email Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;