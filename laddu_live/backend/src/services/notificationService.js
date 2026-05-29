import { getFirebaseAdmin } from '../config/firebase.js';
import { Notification } from '../models/Notification.js';
import { User } from '../models/User.js';

export async function createAndPushNotification({ userId, type, title, body, data = {} }) {
  const notification = await Notification.create({ userId, type, title, body, data });
  const user = await User.findById(userId).select('fcmTokens');
  if (user?.fcmTokens?.length) {
    const admin = getFirebaseAdmin();
    await admin.messaging().sendEachForMulticast({ tokens: user.fcmTokens, notification: { title, body }, data: stringifyData(data) });
  }
  return notification;
}

function stringifyData(data) {
  return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, String(value)]));
}
