import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { useBank } from '../../context/BankContext';

export default function StatementsPage() {
  const { accounts } = useBank();
  const [selectedAccount, setSelectedAccount] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('2026');

  const handleDownload = (format: 'pdf' | 'csv') => {
    if (!selectedAccount || !month) {
      alert('Please select an account and month');
      return;
    }
    alert(`Downloading statement as ${format.toUpperCase()} for ${month} ${year}`);
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div data-testid="statements-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="statements-title">
          Account Statements
        </h1>
        <p className="text-gray-600">Download your account statements</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
        <div className="space-y-4">
          <div>
            <label className="block mb-2 font-medium">Select Account</label>
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded"
              data-testid="account-select"
            >
              <option value="">Choose an account</option>
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>{acc.name} - {acc.accountNumber}</option>
              ))}
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-medium">Month</label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded"
                data-testid="month-select"
              >
                <option value="">Select month</option>
                {months.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2 font-medium">Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded"
                data-testid="year-select"
              >
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={() => handleDownload('pdf')}
              className="flex-1 px-6 py-3 bg-red-600 text-white rounded hover:bg-red-700 flex items-center justify-center gap-2"
              data-testid="download-pdf"
            >
              <Download size={20} />
              Download PDF
            </button>
            <button
              onClick={() => handleDownload('csv')}
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center gap-2"
              data-testid="download-csv"
            >
              <Download size={20} />
              Download CSV
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl mb-4 flex items-center gap-2">
          <FileText size={24} />
          Recent Statements
        </h2>
        <div className="space-y-3">
          {['April 2026', 'March 2026', 'February 2026'].map((period, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 border rounded hover:bg-gray-50" data-testid={`statement-${idx}`}>
              <div>
                <p className="font-medium">{period} - Checking Account</p>
                <p className="text-sm text-gray-600">Generated on {period.split(' ')[0]} 1, {period.split(' ')[1]}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200" data-testid={`view-statement-${idx}`}>
                  View
                </button>
                <button className="px-4 py-2 text-sm bg-blue-700 text-white rounded hover:bg-blue-600" data-testid={`download-statement-${idx}`}>
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
