import { useBank } from '../../context/BankContext';
import { Calendar, X } from 'lucide-react';
import { toast } from 'sonner';

export default function ScheduledPaymentsPage() {
  const { scheduledPayments, beneficiaries, cancelScheduledPayment } = useBank();

  const handleCancel = (id: string) => {
    if (confirm('Are you sure you want to cancel this scheduled payment?')) {
      cancelScheduledPayment(id);
      toast.success('Scheduled payment cancelled');
    }
  };

  const getBeneficiaryName = (beneficiaryId: string) => {
    return beneficiaries.find(b => b.id === beneficiaryId)?.name || 'Unknown';
  };

  return (
    <div data-testid="scheduled-payments-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="scheduled-title">
          Scheduled Payments
        </h1>
        <p className="text-gray-600">View and manage your scheduled payments</p>
      </div>

      {scheduledPayments.filter(p => p.status === 'active').length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Calendar size={48} className="mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl mb-2">No Scheduled Payments</h3>
          <p className="text-gray-600">You don't have any scheduled payments at the moment.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full" data-testid="scheduled-payments-table">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Beneficiary</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Scheduled Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Frequency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {scheduledPayments.filter(p => p.status === 'active').map(payment => (
                <tr key={payment.id} className="hover:bg-gray-50" data-testid={`payment-${payment.id}`}>
                  <td className="px-6 py-4">{getBeneficiaryName(payment.beneficiaryId)}</td>
                  <td className="px-6 py-4 font-medium">${payment.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">{payment.scheduledDate}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {payment.frequency}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleCancel(payment.id)}
                      className="text-red-600 hover:text-red-700 flex items-center gap-1"
                      data-testid={`cancel-payment-${payment.id}`}
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
