import admin from 'firebase-admin';
import { env } from './env.js';

export function getFirebaseAdmin() {
  if (admin.apps.length) return admin;
  if (!env.firebase.projectId || !env.firebase.clientEmail || !env.firebase.privateKey) {
    return admin.initializeApp({ projectId: env.firebase.projectId || 'local-dev' });
  }
  return admin.initializeApp({
    credential: admin.credential.cert({
      projectId: env.firebase.projectId,
      clientEmail: env.firebase.clientEmail,
      privateKey: env.firebase.privateKey
    }),
    storageBucket: `${env.firebase.projectId}.appspot.com`
  });
}
