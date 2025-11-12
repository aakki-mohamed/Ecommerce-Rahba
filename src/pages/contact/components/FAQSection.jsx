import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqCategories = [
    {
      title: 'Partnership & Wholesale',
      icon: 'Handshake',
      faqs: [
        {
          question: 'What are the minimum order requirements for wholesale partnerships?',
          answer: `Our wholesale partnerships start with a minimum order of $2,500 USD or 50 pieces, whichever is lower. We offer flexible terms for established retailers and provide volume discounts starting at 15% for orders over $5,000. Each partnership includes dedicated support, marketing materials, and authentic product certificates.`
        },
        {
          question: 'How do you verify the authenticity of cooperative products?',
          answer: `Every product comes with a Certificate of Authenticity that includes the artisan's signature, cooperative seal, and unique tracking number. We maintain detailed records of each piece's creation process, materials used, and cultural significance. Our verification system ensures 100% authentic, cooperative-made products.`
        },
        {
          question: 'What support do you provide to retail partners?',
          answer: `We provide comprehensive partner support including high-quality product photography, detailed product descriptions, artisan story cards, marketing materials, and ongoing inventory management. Partners also receive priority access to new collections and seasonal products.`
        },
        {
          question: 'Can we visit the cooperatives before establishing a partnership?',
          answer: `Absolutely! We encourage potential partners to visit our cooperatives. We can arrange guided tours, meetings with artisan leaders, and hands-on workshops. These visits help partners understand our mission and build authentic relationships with the artisan community.`
        }
      ]
    },
    {
      title: 'Shipping & Orders',
      icon: 'Truck',
      faqs: [
        {
          question: 'What are your international shipping options and costs?',
          answer: `We offer worldwide shipping with multiple options:\n• Standard International (7-14 days): $15-25 USD\n• Express International (3-5 days): $35-45 USD\n• Premium White Glove (2-3 days): $65-85 USD\n\nFree shipping on orders over $150 USD. All packages include tracking and insurance.`
        },
        {
          question: 'How are fragile items like pottery and ceramics protected?',
          answer: `We use specialized packaging developed specifically for handcrafted items. Each piece is individually wrapped in protective materials, cushioned with eco-friendly padding, and placed in custom-fitted boxes. Our breakage rate is less than 0.5% thanks to our careful packaging process.`
        },
        {
          question: 'What is your return and exchange policy?',
          answer: `We offer a 30-day return policy for unused items in original condition. Due to the handcrafted nature of our products, slight variations are normal and not grounds for return. We provide full refunds for damaged items and will work with you to find suitable replacements.`
        },
        {
          question: 'Do you offer custom orders or personalization?',
          answer: `Yes! Many of our artisans can create custom pieces or add personalization. Custom orders typically take 4-8 weeks and require a 50% deposit. We'll connect you directly with the artisan to discuss your vision and ensure the final piece meets your expectations.`
        }
      ]
    },
    {
      title: 'Cooperative & Impact',icon: 'Heart',
      faqs: [
        {
          question: 'How does purchasing support the artisan cooperatives?',
          answer: `70% of each purchase goes directly to the artisan and their cooperative. This includes fair wages, community development funds, and skill preservation programs. The remaining 30% covers platform operations, shipping, and reinvestment in cooperative growth initiatives.`
        },
        {
          question: 'What training and support do you provide to artisans?',
          answer: `We provide business skills training, quality control workshops, digital marketing education, and financial literacy programs. Artisans also receive access to modern tools while preserving traditional techniques, and we help them develop sustainable practices for their crafts.`
        },
        {
          question: 'How do you ensure fair trade practices?',
          answer: `We maintain transparent pricing, provide fair wages above local standards, ensure safe working conditions, and support community development projects. Our cooperatives are regularly audited by independent fair trade organizations, and we publish annual impact reports.`
        },
        {
          question: 'Can customers meet the artisans who made their products?',
          answer: `Yes! We facilitate connections between customers and artisans through our cooperative visit program, virtual meet-and-greets, and artisan story sharing. Many customers develop ongoing relationships with the artisans whose work they collect.`
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, faqIndex) => {
    const key = `${categoryIndex}-${faqIndex}`;
    setOpenFAQ(openFAQ === key ? null : key);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Frequently Asked Questions</h2>
       <section id="faq">
         <p className="text-muted-foreground">
          Find answers to common questions about partnerships, shipping, and our cooperative mission.
        </p>
         </section>
       
       
      </div>
      {faqCategories?.map((category, categoryIndex) => (
        <div key={categoryIndex} className="bg-card rounded-lg gentle-shadow overflow-hidden">
          <div className="bg-muted/30 px-6 py-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={category?.icon} size={18} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{category?.title}</h3>
            </div>
          </div>
          

          <div className="divide-y divide-border">
            {category?.faqs?.map((faq, faqIndex) => {
              const isOpen = openFAQ === `${categoryIndex}-${faqIndex}`;
              
              return (
                <div key={faqIndex}>
                  <button
                    onClick={() => toggleFAQ(categoryIndex, faqIndex)}
                    className="w-full px-6 py-4 text-left hover:bg-muted/20 transition-colors focus:outline-none focus:bg-muted/20"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium text-foreground pr-4">{faq?.question}</h4>
                      <Icon 
                        name={isOpen ? "ChevronUp" : "ChevronDown"} 
                        size={20} 
                        className="text-muted-foreground flex-shrink-0 transition-transform duration-200" 
                      />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4">
                      <div className="bg-muted/20 rounded-lg p-4">
                        <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                          {faq?.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {/* Still Have Questions */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="HelpCircle" size={24} className="text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Still Have Questions?</h3>
        <p className="text-muted-foreground mb-4">
          Can't find what you're looking for? Our team is here to help with any specific questions about partnerships, products, or our cooperative mission.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="mailto:hello@rahbacooperative.com"
            className="inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            <Icon name="Mail" size={16} className="mr-2" />
            Email Us
          </a>
          <a
            href="tel:+212524387900"
            className="inline-flex items-center justify-center px-4 py-2 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors"
          >
            <Icon name="Phone" size={16} className="mr-2" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;