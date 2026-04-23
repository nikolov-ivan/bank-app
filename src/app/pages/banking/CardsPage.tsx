import { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { CreditCard, Lock, Unlock } from 'lucide-react';
import { toast } from 'sonner';

export default function CardsPage() {
  const { cards, updateCardStatus, updateCardLimit } = useBank();
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [newLimit, setNewLimit] = useState('');

  const handleToggleStatus = (cardId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'frozen' : 'active';
    updateCardStatus(cardId, newStatus as 'active' | 'frozen');
    toast.success(`Card ${newStatus === 'frozen' ? 'frozen' : 'activated'} successfully!`);
  };

  const handleUpdateLimit = () => {
    if (!selectedCard || !newLimit || parseFloat(newLimit) <= 0) {
      toast.error('Please enter a valid limit');
      return;
    }
    updateCardLimit(selectedCard, parseFloat(newLimit));
    toast.success('Daily limit updated successfully!');
    setShowLimitModal(false);
    setSelectedCard(null);
    setNewLimit('');
  };

  const openLimitModal = (cardId: string, currentLimit: number) => {
    setSelectedCard(cardId);
    setNewLimit(currentLimit.toString());
    setShowLimitModal(true);
  };

  return (
    <div data-testid="cards-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="cards-title">
          My Cards
        </h1>
        <p className="text-gray-600">Manage your debit and credit cards</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {cards.map(card => (
          <div key={card.id} data-testid={`card-${card.id}`}>
            <div className={`rounded-lg p-6 text-white h-48 flex flex-col justify-between ${
              card.type === 'credit' ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-600 to-blue-800'
            }`}>
              <div className="flex items-start justify-between">
                <CreditCard size={32} />
                <span className="px-3 py-1 bg-white/20 rounded-full text-xs">
                  {card.type === 'credit' ? 'Credit Card' : 'Debit Card'}
                </span>
              </div>
              <div>
                <p className="text-2xl tracking-wider mb-2" data-testid={`card-number-${card.id}`}>
                  {card.cardNumber}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-75">Card Holder</p>
                    <p className="font-semibold" data-testid={`card-holder-${card.id}`}>{card.cardHolder}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-75">Expires</p>
                    <p className="font-semibold" data-testid={`card-expiry-${card.id}`}>{card.expiryDate}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-4 mt-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600">Daily Limit</p>
                  <p className="text-xl font-semibold" data-testid={`card-limit-${card.id}`}>
                    ${card.dailyLimit.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => openLimitModal(card.id, card.dailyLimit)}
                  className="px-4 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200"
                  data-testid={`change-limit-${card.id}`}
                >
                  Change Limit
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleToggleStatus(card.id, card.status)}
                  className={`flex-1 px-4 py-2 rounded flex items-center justify-center gap-2 ${
                    card.status === 'active'
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                  data-testid={`toggle-status-${card.id}`}
                >
                  {card.status === 'active' ? (
                    <>
                      <Lock size={16} />
                      Freeze Card
                    </>
                  ) : (
                    <>
                      <Unlock size={16} />
                      Unfreeze Card
                    </>
                  )}
                </button>
                <button
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                  data-testid={`view-details-${card.id}`}
                >
                  View Details
                </button>
              </div>

              <div className={`mt-3 px-3 py-2 rounded text-sm ${
                card.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
              }`} data-testid={`card-status-${card.id}`}>
                {card.status === 'active' ? 'Card is active and ready to use' : 'Card is temporarily frozen'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showLimitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-testid="change-limit-modal">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Change Daily Limit</h2>
            <div className="mb-6">
              <label className="block mb-2 font-medium">New Daily Limit</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  value={newLimit}
                  onChange={(e) => setNewLimit(e.target.value)}
                  min="0"
                  step="100"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded"
                  data-testid="new-limit-input"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleUpdateLimit}
                className="flex-1 px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
                data-testid="update-limit-btn"
              >
                Update Limit
              </button>
              <button
                onClick={() => setShowLimitModal(false)}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                data-testid="cancel-limit-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
