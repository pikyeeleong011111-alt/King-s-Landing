import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  import { HelpCircle } from "lucide-react";
  
  const faqData = [
    {
      category: "Customer Service & Support",
      questions: [
        {
          question: "Is 888KING’s customer service good in Papua?",
          answer: "Yes, 888KING prides itself on providing excellent customer service in Papua, with a dedicated team ready to assist with any inquiries."
        },
        {
          question: "Does 888KING provide 24/7 online customer support in Papua?",
          answer: "Absolutely. Our customer support team is available 24/7 to ensure players in Papua can get help whenever they need it."
        },
        {
            question: "Can 888KING resolve common complaints from players in Papua quickly?",
            answer: "We have a streamlined process to address and resolve player complaints promptly, ensuring a fair and satisfactory resolution for our users in Papua."
        },
        {
            question: "Is the deposit and withdrawal speed fast for 888KING users in Papua?",
            answer: "We offer fast and secure transactions for both deposits and withdrawals, utilizing reliable payment methods available in Papua."
        },
        {
            question: "Does 888KING offer customer service in local languages in Papua?",
            answer: "Currently, our primary customer service language is English, but we are working towards offering support in local languages to better serve our Papuan players."
        }
      ],
    },
    {
      category: "Partnerships & Business Expansion",
      questions: [
        {
            question: "Does 888KING have partnerships with local businesses in Papua?",
            answer: "We are actively exploring and establishing partnerships with local businesses in Papua to enhance our services and community engagement."
        },
        {
            question: "Does 888KING cooperate with Cambodia, and does this affect the Papua market?",
            answer: "Our operations in different regions, including any cooperation in Cambodia, are managed independently and do not directly impact our dedicated services for the Papuan market."
        },
        {
            question: "Which industries are 888KING’s main partners in Papua?",
            answer: "We are looking to partner with technology, entertainment, and payment solution providers in Papua to improve the user experience."
        },
        {
            question: "Does the Papuan government support the growth of 888KING?",
            answer: "We operate in compliance with all local regulations and are optimistic about the growth of the digital entertainment sector in Papua."
        },
        {
            question: "What is the scale of 888KING’s investment in Papua?",
            answer: "We are committed to a long-term investment in Papua, focusing on technology, marketing, and customer support to build a strong presence."
        }
      ],
    },
    {
        category: "Reputation & Security",
        questions: [
          {
              question: "Does 888KING hold a legal license to operate in Papua?",
              answer: "888KING operates under an international online gaming license, and we ensure our services comply with the applicable regulations for players from Papua."
          },
          {
              question: "How does 888KING ensure the safety of players’ funds in Papua?",
              answer: "We use advanced encryption and secure payment gateways to protect all financial transactions. Player funds are held in segregated accounts for maximum security."
          },
          {
              question: "How well does 888KING protect player privacy in Papua?",
              answer: "Player privacy is a top priority. We have a strict privacy policy and use state-of-the-art security measures to protect all personal data."
          },
          {
              question: "Does 888KING cooperate with international security organizations to protect Papuan users?",
              answer: "Yes, we work with leading international security firms to regularly audit and enhance our security protocols, ensuring a safe platform for all users, including those in Papua."
          },
          {
              question: "Has 888KING received any negative news or bad reviews in Papua?",
              answer: "We strive for player satisfaction and take all feedback seriously. While isolated issues may occur, we are dedicated to resolving them and continuously improving our service."
          }
        ],
      },
      {
        category: "User Experience & Localization",
        questions: [
          {
              question: "Does 888KING support local currency transactions in Papua?",
              answer: "We are working on integrating local currency options to make transactions more convenient for our players in Papua."
          },
          {
              question: "Does 888KING provide exclusive promotions for Papuan players?",
              answer: "Yes, we offer special bonuses and promotions tailored specifically for our players in Papua."
          },
          {
              question: "How active are players from Papua on the 888KING platform?",
              answer: "We have a growing and active community of players from Papua who enjoy our diverse range of games and features."
          },
          {
              question: "Is the mobile experience of 888KING smooth for users in Papua?",
              answer: "Our platform is fully optimized for mobile devices, providing a seamless and high-quality gaming experience for users in Papua on both smartphones and tablets."
          },
          {
              question: "Has 888KING ever held offline promotions or events in Papua?",
              answer: "We are considering hosting offline events and promotions in Papua in the future to engage more closely with our player community."
          }
        ],
      },
  ];
  
  const FaqSection = () => {
    return (
      <section id="faq" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="multiple" className="w-full">
                {faqData.map((categoryItem) => (
                    <div key={categoryItem.category} className="mb-6">
                        <h3 className="text-2xl font-semibold font-headline mb-4 flex items-center">
                            <HelpCircle className="h-6 w-6 mr-3 text-primary" />
                            {categoryItem.category}
                        </h3>
                        {categoryItem.questions.map((faq, index) => (
                            <AccordionItem value={`${categoryItem.category}-${index}`} key={index} className="bg-card border-b-0 rounded-lg mb-2 shadow-sm">
                                <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="px-6 pb-4 text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </div>
                ))}
            </Accordion>
          </div>
        </div>
      </section>
    );
  };
  
  export default FaqSection;
  