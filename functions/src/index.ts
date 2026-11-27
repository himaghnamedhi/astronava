import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

const db = admin.firestore();

export const getUserProfile = functions.https.onRequest(async (req, res) => {
  // CORS handling
  res.set('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'GET');
    res.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.status(204).send('');
    return;
  }

  // Authentication check
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).send({ error: 'Unauthorized' });
    return;
  }

  const token = authHeader.split('Bearer ')[1]?.trim();
  if (!token) {
    res.status(401).send({ error: 'Unauthorized' });
    return;
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    if (!decodedToken.email_verified) {
      res.status(403).send({ error: 'Forbidden: Verified email required' });
      return;
    }
    const uid = decodedToken.uid;

    // Fetch user profile from Firestore
    const userSnap = await db.doc(`users/${uid}`).get();

    if (!userSnap.exists) {
      res.status(404).send({ error: 'User profile not found' });
      return;
    }

    res.status(200).send(userSnap.data());
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).send({ error: 'Internal Server Error' });
  }
});

/**
 * Scheduled Firebase Cloud Function running every hour to check for 'pending' or 'payment_pending'
 * reports older than 24 hours and send automated email reminders enforcing "no report sending without payment".
 */
export const sendPendingPaymentReminders = functions.pubsub.schedule('every 1 hours').onRun(async (context) => {
  const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
  
  try {
    const reportsSnapshot = await db.collection('reports')
      .where('status', 'in', ['pending', 'payment_pending'])
      .get();

    const batch = db.batch();
    let remindersCount = 0;

    for (const docSnap of reportsSnapshot.docs) {
      const data = docSnap.data();
      const createdAt = data.createdAt ? new Date(data.createdAt).getTime() : 0;
      const reminderSent = data.reminderSent || false;

      // If created more than 24 hours ago and reminder not yet sent
      if (createdAt > 0 && createdAt < twentyFourHoursAgo && !reminderSent) {
        const userEmail = data.email || data.customerEmail;
        if (userEmail) {
          console.log(`Sending payment pending reminder to ${userEmail} for report ${docSnap.id}`);
          
          await db.collection('mail_queue').add({
            to: userEmail,
            message: {
              subject: 'Action Required: Complete Payment for Your Vedic Astrology Report',
              text: `Namaste,\n\nWe noticed you have a pending payment for your requested ${data.reportType || 'astrological report'}. Complete your secure payment to unlock and download your certified report.\n\nNote: No report can be dispatched without verified payment.\n\nBlessings,\nAstronava Team`,
              html: `<p>Namaste,</p><p>We noticed you have a pending payment for your requested <strong>${data.reportType || 'astrological report'}</strong>. Complete your secure payment to unlock and download your certified report.</p><p><em>Note: No report can be dispatched without verified payment.</em></p><p>Blessings,<br/>Astronava Team</p>`
            },
            createdAt: new Date().toISOString()
          });

          batch.update(docSnap.ref, { reminderSent: true, reminderSentAt: new Date().toISOString() });
          remindersCount++;
        }
      }
    }

    if (remindersCount > 0) {
      await batch.commit();
      console.log(`Successfully queued ${remindersCount} payment reminder emails for unpaid reports.`);
    }

    return null;
  } catch (error) {
    console.error('Error sending pending payment reminders:', error);
    return null;
  }
});
