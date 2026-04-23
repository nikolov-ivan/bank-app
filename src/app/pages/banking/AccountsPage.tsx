import { useBank } from '../../context/BankContext';
import { CreditCard, Wallet, TrendingDown } from 'lucide-react';

export default function AccountsPage() {
  const { accounts } = useBank();

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'checking':
      case 'savings':
        return Wallet;
      case 'credit':
        return CreditCard;
      case 'loan':
        return TrendingDown;
      default:
        return Wallet;
    }
  };

  const getAccountColor = (type: string) => {
    switch (type) {
      case 'checking':
        return 'bg-green-100 text-green-700';
      case 'savings':
        return 'bg-purple-100 text-purple-700';
      case 'credit':
        return 'bg-red-100 text-red-700';
      case 'loan':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div data-testid="accounts-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="accounts-title">
          My Accounts
        </h1>
        <p className="text-gray-600">Manage and view all your accounts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {accounts.map(account => {
          const Icon = getAccountIcon(account.type);
          return (
            <div
              key={account.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              data-testid={`account-card-${account.id}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getAccountColor(account.type)}`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold" data-testid={`account-name-${account.id}`}>
                      {account.name}
                    </h2>
                    <p className="text-sm text-gray-500" data-testid={`account-number-${account.id}`}>
                      {account.accountNumber}
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  account.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`} data-testid={`account-status-${account.id}`}>
                  {account.status}
                </span>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-1">Available Balance</p>
                <p className="text-3xl font-bold" data-testid={`account-balance-${account.id}`}>
                  {account.balance < 0 ? '-' : ''}${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-gray-500 mt-1">{account.currency}</p>
              </div>

              <div className="flex gap-2">
                <button
                  className="flex-1 px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 transition"
                  data-testid={`account-view-details-${account.id}`}
                >
                  View Details
                </button>
                <button
                  className="flex-1 px-4 py-2 border border-blue-700 text-blue-700 rounded hover:bg-blue-50 transition"
                  data-testid={`account-transaction-history-${account.id}`}
                >
                  Transaction History
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-blue-50 rounded-lg p-6 text-center">
        <h3 className="text-xl mb-2">Need a New Account?</h3>
        <p className="text-gray-700 mb-4">Open a new savings or checking account in minutes</p>
        <button
          className="px-6 py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition"
          data-testid="open-new-account-btn"
        >
          Open New Account
        </button>
      </div>
    </div>
  );
}
