import { CreditCard, PiggyBank, Landmark, Briefcase } from 'lucide-react';

export default function ProductsPage() {
  const products = [
    {
      id: 'checking',
      icon: Landmark,
      name: 'Checking Account',
      description: 'Everyday banking with no minimum balance and free debit card',
      features: ['No monthly fees', 'Free ATM withdrawals', 'Mobile check deposit', 'Overdraft protection'],
    },
    {
      id: 'savings',
      icon: PiggyBank,
      name: 'Savings Account',
      description: 'High-yield savings with competitive interest rates',
      features: ['2.5% APY', 'No minimum balance', 'Automatic transfers', 'FDIC insured'],
    },
    {
      id: 'credit',
      icon: CreditCard,
      name: 'Credit Cards',
      description: 'Premium credit cards with rewards and cashback',
      features: ['Up to 3% cashback', 'No annual fee', 'Travel rewards', 'Purchase protection'],
    },
    {
      id: 'business',
      icon: Briefcase,
      name: 'Business Banking',
      description: 'Complete banking solutions for your business',
      features: ['Business checking', 'Merchant services', 'Payroll solutions', 'Business loans'],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12" data-testid="products-page">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl mb-4 text-center" data-testid="products-title">
          Our Products
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12" data-testid="products-subtitle">
          Comprehensive banking solutions tailored to your needs
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              data-testid={`product-${product.id}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <product.icon className="text-blue-700" size={24} />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-2" data-testid={`product-${product.id}-name`}>
                    {product.name}
                  </h2>
                  <p className="text-gray-600 mb-4" data-testid={`product-${product.id}-description`}>
                    {product.description}
                  </p>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-700 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    className="mt-6 px-6 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 transition"
                    data-testid={`product-${product.id}-apply-btn`}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
