import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How do I open an account?',
      answer: 'You can open an account online by clicking the "Sign Up" button and filling out the registration form. The process takes about 5 minutes.',
    },
    {
      question: 'What are the minimum balance requirements?',
      answer: 'Our checking and savings accounts have no minimum balance requirements. You can start with any amount.',
    },
    {
      question: 'How can I reset my password?',
      answer: 'Click on "Forgot Password" on the login page, enter your email address, and follow the instructions sent to your email.',
    },
    {
      question: 'Are my deposits insured?',
      answer: 'Yes, all deposits are FDIC insured up to $250,000 per depositor.',
    },
    {
      question: 'What is two-factor authentication?',
      answer: 'Two-factor authentication (2FA) adds an extra layer of security by requiring a code sent to your phone in addition to your password.',
    },
    {
      question: 'How do I transfer money to another bank?',
      answer: 'Log in to your account, go to Transfer, select "External Transfer", and add the recipient\'s bank details.',
    },
    {
      question: 'Can I freeze my card?',
      answer: 'Yes, you can instantly freeze and unfreeze your cards from the Cards page in your account dashboard.',
    },
    {
      question: 'How do I view my account statements?',
      answer: 'Navigate to the Statements page in your dashboard where you can view and download statements in PDF or CSV format.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 py-12" data-testid="faq-page">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl mb-4 text-center" data-testid="faq-title">
          Frequently Asked Questions
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Find answers to common questions about DemoBank
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
              data-testid={`faq-item-${index}`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition"
                data-testid={`faq-question-${index}`}
              >
                <span className="font-medium">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-blue-700 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t" data-testid={`faq-answer-${index}`}>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl mb-4">Still have questions?</h2>
          <p className="text-gray-700 mb-6">
            Our customer support team is available 24/7 to assist you.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition"
            data-testid="faq-contact-btn"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
