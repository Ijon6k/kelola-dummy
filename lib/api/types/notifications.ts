export type InboxType = 'PROCESSING' | 'ON_THE_WAY' | 'ARRIVED' | 'COMPLETED' | 'DEFAULT';

export interface InboxItem {
  id: number;
  type: InboxType;
  wasteType: string;
  volume: number;
  unit: string;
  createdAt: string;
}

export type MobileNotificationType = 'NEW_PICKUP' | 'SYNC_SUCCESS' | 'REQUEST_SUCCESS';

export interface MobileNotificationItem {
  id: number;
  type: MobileNotificationType;
  role: string;
  isInbox?: boolean;
  wasteType?: string;
  site?: string;
  volume?: number;
  unit?: string;
  logId?: string;
  hasAction?: boolean;
}
