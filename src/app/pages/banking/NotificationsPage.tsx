import { useBank } from '../../context/BankContext';
import { Bell, Check } from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useBank();

  return (
    <div data-testid="notifications-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="notifications-title">
          Notifications
        </h1>
        <p className="text-gray-600">Stay updated with your account activity</p>
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Bell size={48} className="mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl mb-2">No Notifications</h3>
          <p className="text-gray-600">You're all caught up!</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md divide-y">
          {notifications.map(notif => (
            <div
              key={notif.id}
              className={`p-6 flex items-start gap-4 hover:bg-gray-50 transition ${
                !notif.read ? 'bg-blue-50' : ''
              }`}
              data-testid={`notification-${notif.id}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                !notif.read ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <Bell className={!notif.read ? 'text-blue-700' : 'text-gray-500'} size={20} />
              </div>
              <div className="flex-1">
                <p className={`mb-1 ${!notif.read ? 'font-medium' : ''}`} data-testid={`notification-message-${notif.id}`}>
                  {notif.message}
                </p>
                <p className="text-sm text-gray-500" data-testid={`notification-date-${notif.id}`}>
                  {notif.date}
                </p>
              </div>
              {!notif.read && (
                <button
                  onClick={() => markNotificationRead(notif.id)}
                  className="px-3 py-1 text-sm bg-blue-700 text-white rounded hover:bg-blue-600 flex items-center gap-1"
                  data-testid={`mark-read-${notif.id}`}
                >
                  <Check size={16} />
                  Mark as Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
