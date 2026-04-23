import { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { Search, Filter, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TransactionsPage() {
  const { transactions, accounts } = useBank();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 10;

  let filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAccount = selectedAccount === 'all' || tx.accountId === selectedAccount;
    const matchesStatus = selectedStatus === 'all' || tx.status === selectedStatus;
    const matchesType = selectedType === 'all' || tx.type === selectedType;
    return matchesSearch && matchesAccount && matchesStatus && matchesType;
  });

  if (sortBy === 'date-desc') {
    filteredTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } else if (sortBy === 'date-asc') {
    filteredTransactions.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } else if (sortBy === 'amount-desc') {
    filteredTransactions.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
  } else if (sortBy === 'amount-asc') {
    filteredTransactions.sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount));
  }

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const handleDownload = (format: 'pdf' | 'csv') => {
    alert(`Downloading transactions as ${format.toUpperCase()}`);
  };

  return (
    <div data-testid="transactions-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="transactions-title">
          Transaction History
        </h1>
        <p className="text-gray-600">View and search all your transactions</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
                data-testid="transaction-search-input"
              />
            </div>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2"
            data-testid="toggle-filters-btn"
          >
            <Filter size={20} />
            Filters
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded"
            data-testid="sort-select"
          >
            <option value="date-desc">Date (Newest)</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
          </select>
          <button
            onClick={() => handleDownload('pdf')}
            className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 flex items-center gap-2"
            data-testid="download-pdf-btn"
          >
            <Download size={20} />
            PDF
          </button>
          <button
            onClick={() => handleDownload('csv')}
            className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-600 flex items-center gap-2"
            data-testid="download-csv-btn"
          >
            <Download size={20} />
            CSV
          </button>
        </div>

        {showFilters && (
          <div className="grid md:grid-cols-3 gap-4 pt-4 border-t" data-testid="filter-panel">
            <div>
              <label className="block mb-2 text-sm font-medium">Account</label>
              <select
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded"
                data-testid="filter-account-select"
              >
                <option value="all">All Accounts</option>
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>{acc.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded"
                data-testid="filter-status-select"
              >
                <option value="all">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded"
                data-testid="filter-type-select"
              >
                <option value="all">All Types</option>
                <option value="credit">Credit</option>
                <option value="debit">Debit</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" data-testid="transactions-table">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedTransactions.map(tx => (
                <tr key={tx.id} className="hover:bg-gray-50" data-testid={`transaction-row-${tx.id}`}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{tx.date}</td>
                  <td className="px-6 py-4 text-sm">{tx.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{tx.category}</td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                    tx.type === 'credit' ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {tx.type === 'credit' ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      tx.status === 'completed' ? 'bg-green-100 text-green-700' :
                      tx.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      tx.status === 'failed' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="p-8 text-center text-gray-500" data-testid="no-transactions">
            No transactions found matching your criteria.
          </div>
        )}

        {totalPages > 1 && (
          <div className="px-6 py-4 border-t flex items-center justify-between" data-testid="pagination">
            <p className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} transactions
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="pagination-prev"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="px-4 py-1 border border-gray-300 rounded bg-gray-50" data-testid="pagination-current">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="pagination-next"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
