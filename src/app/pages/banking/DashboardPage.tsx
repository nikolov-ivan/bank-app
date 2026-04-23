import { useBank } from '../../context/BankContext';
import { ArrowUpRight, ArrowDownRight, CreditCard, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  const { user, accounts, transactions } = useBank();

  const totalBalance = accounts
    .filter(acc => acc.type !== 'credit' && acc.type !== 'loan')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const recentTransactions = transactions.slice(0, 5);

  const chartData = [
    { month: 'Jan', balance: 48000 },
    { month: 'Feb', balance: 52000 },
    { month: 'Mar', balance: 49000 },
    { month: 'Apr', balance: 58000 },
  ];

  return (
    <div data-testid="dashboard-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="dashboard-title">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600" data-testid="dashboard-subtitle">
          Here's an overview of your accounts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6" data-testid="total-balance-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Total Balance</span>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="text-blue-700" size={20} />
            </div>
          </div>
          <p className="text-3xl mb-1" data-testid="total-balance-amount">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-green-600">+2.5% from last month</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6" data-testid="checking-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Checking</span>
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <CreditCard className="text-green-700" size={20} />
            </div>
          </div>
          <p className="text-3xl mb-1">
            ${accounts.find(a => a.type === 'checking')?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-gray-500">{accounts.find(a => a.type === 'checking')?.accountNumber}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6" data-testid="savings-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Savings</span>
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <TrendingUp className="text-purple-700" size={20} />
            </div>
          </div>
          <p className="text-3xl mb-1">
            ${accounts.find(a => a.type === 'savings')?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-gray-500">{accounts.find(a => a.type === 'savings')?.accountNumber}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6" data-testid="credit-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Credit Card</span>
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <CreditCard className="text-red-700" size={20} />
            </div>
          </div>
          <p className="text-3xl mb-1">
            ${Math.abs(accounts.find(a => a.type === 'credit')?.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-gray-500">Outstanding balance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6" data-testid="balance-chart">
          <h2 className="text-xl mb-4">Balance Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="balance" stroke="#1d4ed8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6" data-testid="quick-actions">
          <h2 className="text-xl mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/banking/transfer"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-center"
              data-testid="quick-action-transfer"
            >
              <ArrowUpRight className="mx-auto mb-2 text-blue-700" size={24} />
              <p className="font-medium">Transfer Money</p>
            </a>
            <a
              href="/banking/cards"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-center"
              data-testid="quick-action-cards"
            >
              <CreditCard className="mx-auto mb-2 text-blue-700" size={24} />
              <p className="font-medium">Manage Cards</p>
            </a>
            <a
              href="/banking/statements"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-center"
              data-testid="quick-action-statements"
            >
              <ArrowDownRight className="mx-auto mb-2 text-blue-700" size={24} />
              <p className="font-medium">View Statements</p>
            </a>
            <a
              href="/banking/beneficiaries"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-center"
              data-testid="quick-action-beneficiaries"
            >
              <TrendingUp className="mx-auto mb-2 text-blue-700" size={24} />
              <p className="font-medium">Beneficiaries</p>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6" data-testid="recent-transactions">
        <h2 className="text-xl mb-4">Recent Transactions</h2>
        <div className="space-y-3">
          {recentTransactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between py-3 border-b last:border-b-0" data-testid={`transaction-${tx.id}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  tx.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {tx.type === 'credit' ? (
                    <ArrowDownRight className="text-green-700" size={20} />
                  ) : (
                    <ArrowUpRight className="text-red-700" size={20} />
                  )}
                </div>
                <div>
                  <p className="font-medium">{tx.description}</p>
                  <p className="text-sm text-gray-500">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${tx.type === 'credit' ? 'text-green-600' : 'text-gray-900'}`}>
                  {tx.type === 'credit' ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                </p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  tx.status === 'completed' ? 'bg-green-100 text-green-700' :
                  tx.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  tx.status === 'failed' ? 'bg-red-100 text-red-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        <a
          href="/banking/transactions"
          className="block mt-4 text-center text-blue-700 hover:underline"
          data-testid="view-all-transactions"
        >
          View All Transactions →
        </a>
      </div>
    </div>
  );
}
