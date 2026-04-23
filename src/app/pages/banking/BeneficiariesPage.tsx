import { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { Users, Plus, Edit, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

export default function BeneficiariesPage() {
  const { beneficiaries, addBeneficiary, updateBeneficiary, deleteBeneficiary } = useBank();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    accountNumber: '',
    bankName: '',
    type: 'domestic' as 'domestic' | 'international',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
    if (!formData.bankName.trim()) newErrors.bankName = 'Bank name is required';
    return newErrors;
  };

  const handleAdd = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    addBeneficiary(formData);
    toast.success('Beneficiary added successfully!');
    setShowAddModal(false);
    setFormData({ name: '', accountNumber: '', bankName: '', type: 'domestic' });
  };

  const handleEdit = () => {
    if (!selectedBeneficiary) return;
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    updateBeneficiary(selectedBeneficiary, formData);
    toast.success('Beneficiary updated successfully!');
    setShowEditModal(false);
    setFormData({ name: '', accountNumber: '', bankName: '', type: 'domestic' });
    setSelectedBeneficiary(null);
  };

  const handleDelete = () => {
    if (!selectedBeneficiary) return;
    deleteBeneficiary(selectedBeneficiary);
    toast.success('Beneficiary deleted successfully!');
    setShowDeleteModal(false);
    setSelectedBeneficiary(null);
  };

  const openEditModal = (id: string) => {
    const beneficiary = beneficiaries.find(b => b.id === id);
    if (beneficiary) {
      setFormData({
        name: beneficiary.name,
        accountNumber: beneficiary.accountNumber,
        bankName: beneficiary.bankName,
        type: beneficiary.type,
      });
      setSelectedBeneficiary(id);
      setShowEditModal(true);
    }
  };

  const openDeleteModal = (id: string) => {
    setSelectedBeneficiary(id);
    setShowDeleteModal(true);
  };

  return (
    <div data-testid="beneficiaries-page">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2" data-testid="beneficiaries-title">
            Beneficiaries
          </h1>
          <p className="text-gray-600">Manage your saved beneficiaries</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 flex items-center gap-2"
          data-testid="add-beneficiary-btn"
        >
          <Plus size={20} />
          Add Beneficiary
        </button>
      </div>

      {beneficiaries.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center" data-testid="empty-beneficiaries">
          <Users size={48} className="mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl mb-2">No Beneficiaries</h3>
          <p className="text-gray-600 mb-6">You haven't added any beneficiaries yet.</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-blue-700 text-white rounded hover:bg-blue-600"
            data-testid="empty-add-beneficiary-btn"
          >
            Add Your First Beneficiary
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {beneficiaries.map(beneficiary => (
            <div
              key={beneficiary.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              data-testid={`beneficiary-card-${beneficiary.id}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1" data-testid={`beneficiary-name-${beneficiary.id}`}>
                    {beneficiary.name}
                  </h3>
                  <p className="text-sm text-gray-600" data-testid={`beneficiary-account-${beneficiary.id}`}>
                    {beneficiary.accountNumber}
                  </p>
                  <p className="text-sm text-gray-500" data-testid={`beneficiary-bank-${beneficiary.id}`}>
                    {beneficiary.bankName}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  beneficiary.type === 'domestic' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                }`} data-testid={`beneficiary-type-${beneficiary.id}`}>
                  {beneficiary.type}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openEditModal(beneficiary.id)}
                  className="flex-1 px-3 py-2 border border-blue-700 text-blue-700 rounded hover:bg-blue-50 flex items-center justify-center gap-2"
                  data-testid={`edit-beneficiary-${beneficiary.id}`}
                >
                  <Edit size={16} />
                  Edit
                </button>
                <button
                  onClick={() => openDeleteModal(beneficiary.id)}
                  className="flex-1 px-3 py-2 border border-red-600 text-red-600 rounded hover:bg-red-50 flex items-center justify-center gap-2"
                  data-testid={`delete-beneficiary-${beneficiary.id}`}
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Beneficiary Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-testid="add-beneficiary-modal">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Add Beneficiary</h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block mb-2 font-medium">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="add-beneficiary-name-input"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block mb-2 font-medium">Account Number *</label>
                <input
                  type="text"
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.accountNumber ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="add-beneficiary-account-input"
                />
                {errors.accountNumber && <p className="text-red-500 text-sm mt-1">{errors.accountNumber}</p>}
              </div>
              <div>
                <label className="block mb-2 font-medium">Bank Name *</label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.bankName ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="add-beneficiary-bank-input"
                />
                {errors.bankName && <p className="text-red-500 text-sm mt-1">{errors.bankName}</p>}
              </div>
              <div>
                <label className="block mb-2 font-medium">Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                  data-testid="add-beneficiary-type-select"
                >
                  <option value="domestic">Domestic</option>
                  <option value="international">International</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
                data-testid="add-beneficiary-submit"
              >
                Add Beneficiary
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                data-testid="add-beneficiary-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Beneficiary Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-testid="edit-beneficiary-modal">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Edit Beneficiary</h2>
              <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block mb-2 font-medium">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="edit-beneficiary-name-input"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block mb-2 font-medium">Account Number *</label>
                <input
                  type="text"
                  name="accountNumber"
                  value={formData.accountNumber}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.accountNumber ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="edit-beneficiary-account-input"
                />
                {errors.accountNumber && <p className="text-red-500 text-sm mt-1">{errors.accountNumber}</p>}
              </div>
              <div>
                <label className="block mb-2 font-medium">Bank Name *</label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded ${errors.bankName ? 'border-red-500' : 'border-gray-300'}`}
                  data-testid="edit-beneficiary-bank-input"
                />
                {errors.bankName && <p className="text-red-500 text-sm mt-1">{errors.bankName}</p>}
              </div>
              <div>
                <label className="block mb-2 font-medium">Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded"
                  data-testid="edit-beneficiary-type-select"
                >
                  <option value="domestic">Domestic</option>
                  <option value="international">International</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleEdit}
                className="flex-1 px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
                data-testid="edit-beneficiary-submit"
              >
                Update Beneficiary
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                data-testid="edit-beneficiary-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-testid="delete-beneficiary-modal">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Confirm Deletion</h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this beneficiary? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                data-testid="confirm-delete-beneficiary"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                data-testid="cancel-delete-beneficiary"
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
