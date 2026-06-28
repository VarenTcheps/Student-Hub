import { Notification } from '../../../types';

export interface NotificationsService {
  getNotifications(): Promise<Notification[]>;
  markAsRead(notificationId: string): Promise<void>;
  markAllAsRead(): Promise<void>;
  sendNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'read'>): Promise<Notification>;
}

export class MockNotificationsService implements NotificationsService {
  async getNotifications() {
    return [];
  }

  async markAsRead(notificationId: string) {}

  async markAllAsRead() {}

  async sendNotification(data: Omit<Notification, 'id' | 'createdAt' | 'read'>) {
    return {
      id: `notif_${Date.now()}`,
      ...data,
      read: false,
      createdAt: new Date().toISOString(),
    };
  }
}
