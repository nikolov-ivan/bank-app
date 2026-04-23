import { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { toast } from 'sonner';

export default function TransferPage() {
  const { accounts, beneficiaries, transfer } = useBank();
  const [transferType, setTransferType] = useState<'own' | 'beneficiary' | 'international'>('own');
  const [formData, setFormData] = useState({
    fromAccount: '',
    toAccount: '',
    beneficiaryId: '',
    amount: '',
    description: '',
    scheduledDate: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fromAccount) newErrors.fromAccount = 'Please select an account';
    if (transferType === 'own' && !formData.toAccount) newErrors.toAccount = 'Please select destination account';
    if (transferType === 'beneficiary' && !formData.beneficiaryId) newErrors.beneficiaryId = 'Please select a beneficiary';
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Please enter a valid amount';
    if (transferType === 'own' && formData.fromAccount === formData.toAccount) {
      newErrors.toAccount = 'Cannot transfer to the same account';
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    await transfer({
      fromAccount: formData.fromAccount,
      toAccount: formData.toAccount || formData.beneficiaryId,
      amount: parseFloat(formData.amount),
      description: formData.description,
    });
    setLoading(false);

    toast.success('Transfer completed successfully!');
    setFormData({
      fromAccount: '',
      toAccount: '',
      beneficiaryId: '',
      amount: '',
      description: '',
      scheduledDate: '',
    });
  };

  return (
    <div data-testid="transfer-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="transfer-title">
          Transfer Money
        </h1>
        <p className="text-gray-600">Send money to your accounts or beneficiaries</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
        <div className="flex gap-4 mb-6" data-testid="transfer-type-tabs">
          <button
            onClick={() => setTransferType('own')}
            className={`flex-1 py-2 px-4 rounded ${
              transferType === 'own' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
            }`}
            data-testid="transfer-type-own"
          >
            Between My Accounts
          </button>
          <button
            onClick={() => setTransferType('beneficiary')}
            className={`flex-1 py-2 px-4 rounded ${
              transferType === 'beneficiary' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
            }`}
            data-testid="transfer-type-beneficiary"
          >
            To Beneficiary
          </button>
          <button
            onClick={() => setTransferType('international')}
            className={`flex-1 py-2 px-4 rounded ${
              transferType === 'international' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
            }`}
            data-testid="transfer-type-international"
          >
            International
          </button>
        </div>

        <form onSubmit={handleSubmit} data-testid="transfer-form">
          <div className="mb-4">
            <label htmlFor="fromAccount" className="block mb-2 font-medium">
              From Account *
            </label>
            <select
              id="fromAccount"
              name="fromAccount"
              value={formData.fromAccount}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded ${errors.fromAccount ? 'border-red-500' : 'border-gray-300'}`}
              data-testid="from-account-select"
            >
              <option value="">Select account</option>
              {accounts.filter(acc => acc.type !== 'credit' && acc.type !== 'loan').map(acc => (
                <option key={acc.id} value={acc.id}>
                  {acc.name} - ${acc.balance.toFixed(2)}
                </option>
              ))}
            </select>
            {errors.fromAccount && <p className="text-red-500 text-sm mt-1" data-testid="from-account-error">{errors.fromAccount}</p>}
          </div>

          {transferType === 'own' && (
            <div className="mb-4">
              <label htmlFor="toAccount" className="block mb-2 font-medium">
                To Account *
              </label>
              <select
                id="toAccount"
                name="toAccount"
                value={formData.toAccount}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded ${errors.toAccount ? 'border-red-500' : 'border-gray-300'}`}
                data-testid="to-account-select"
              >
                <option value="">Select account</option>
                {accounts.filter(acc => acc.type !== 'credit' && acc.type !== 'loan').map(acc => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name}
                  </option>
                ))}
              </select>
              {errors.toAccount && <p className="text-red-500 text-sm mt-1" data-testid="to-account-error">{errors.toAccount}</p>}
            </div>
          )}

          {transferType === 'beneficiary' && (
            <div className="mb-4">
              <label htmlFor="beneficiaryId" className="block mb-2 font-medium">
                Beneficiary *
              </label>
              <select
                id="beneficiaryId"
                name="beneficiaryId"
                value={formData.beneficiaryId}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded ${errors.beneficiaryId ? 'border-red-500' : 'border-gray-300'}`}
                data-testid="beneficiary-select"
              >
                <option value="">Select beneficiary</option>
                {beneficiaries.map(ben => (
                  <option key={ben.id} value={ben.id}>
                    {ben.name} - {ben.accountNumber}
                  </option>
                ))}
              </select>
              {errors.beneficiaryId && <p className="text-red-500 text-sm mt-1" data-testid="beneficiary-error">{errors.beneficiaryId}</p>}
            </div>
          )}

          {transferType === 'international' && (
            <>
              <div className="mb-4">
                <label htmlFor="recipientName" className="block mb-2 font-medium">
                  Recipient Name *
                </label>
                <input
                  type="text"
                  id="recipientName"
                  name="recipientName"
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                  data-testid="recipient-name-input"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="iban" className="block mb-2 font-medium">
                  IBAN / Account Number *
                </label>
                <input
                  type="text"
                  id="iban"
                  name="iban"
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                  data-testid="iban-input"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="swiftCode" className="block mb-2 font-medium">
                  SWIFT/BIC Code *
                </label>
                <input
                  type="text"
                  id="swiftCode"
                  name="swiftCode"
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                  data-testid="swift-code-input"
                />
              </div>
            </>
          )}

          <div className="mb-4">
            <label htmlFor="amount" className="block mb-2 font-medium">
              Amount *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                step="0.01"
                min="0"
                className={`w-full pl-8 pr-4 py-2 border rounded ${errors.amount ? 'border-red-500' : 'border-gray-300'}`}
                data-testid="amount-input"
              />
            </div>
            {errors.amount && <p className="text-red-500 text-sm mt-1" data-testid="amount-error">{errors.amount}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="block mb-2 font-medium">
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded"
              data-testid="description-textarea"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="scheduledDate" className="block mb-2 font-medium">
              Schedule for Later (Optional)
            </label>
            <input
              type="date"
              id="scheduledDate"
              name="scheduledDate"
              value={formData.scheduledDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 border border-gray-300 rounded"
              data-testid="scheduled-date-input"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition disabled:bg-gray-400"
              data-testid="transfer-submit-btn"
            >
              {loading ? 'Processing...' : 'Transfer Money'}
            </button>
            <button
              type="button"
              onClick={() => setFormData({
                fromAccount: '',
                toAccount: '',
                beneficiaryId: '',
                amount: '',
                description: '',
                scheduledDate: '',
              })}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition"
              data-testid="transfer-reset-btn"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
