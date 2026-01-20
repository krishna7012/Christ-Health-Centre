import {
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';

// Health Centre Services

/**
 * Get a specific health centre document
 * @param {string} centreId - The centre ID (A, B, C, or D)
 * @returns {Promise<Object>} The centre data
 */
export const getHealthCentre = async (centreId) => {
  try {
    const docRef = doc(db, 'health_centres', centreId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log('No such health centre!');
      return null;
    }
  } catch (error) {
    console.error('Error getting health centre:', error);
    throw error;
  }
};

/**
 * Subscribe to real-time updates for a health centre
 * @param {string} centreId - The centre ID
 * @param {Function} callback - Function to call when data changes
 * @returns {Function} Unsubscribe function
 */
export const subscribeToHealthCentre = (centreId, callback) => {
  try {
    const docRef = doc(db, 'health_centres', centreId);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        callback({ id: docSnap.id, ...docSnap.data() });
      } else {
        callback(null);
      }
    });
    return unsubscribe;
  } catch (error) {
    console.error('Error subscribing to health centre:', error);
    throw error;
  }
};

/**
 * Get all health centres
 * @returns {Promise<Array>} Array of all health centres
 */
export const getAllHealthCentres = async () => {
  try {
    const collectionRef = collection(db, 'health_centres');
    const querySnapshot = await getDocs(collectionRef);
    const centres = [];
    querySnapshot.forEach((doc) => {
      centres.push({ id: doc.id, ...doc.data() });
    });
    return centres;
  } catch (error) {
    console.error('Error getting all health centres:', error);
    throw error;
  }
};

/**
 * Update health centre status (admin only)
 * @param {string} centreId - The centre ID
 * @param {Object} updates - The fields to update
 * @returns {Promise<void>}
 */
export const updateHealthCentre = async (centreId, updates) => {
  try {
    const docRef = doc(db, 'health_centres', centreId);
    await setDoc(
      docRef,
      {
        ...updates,
        lastUpdated: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    console.error('Error updating health centre:', error);
    throw error;
  }
};

// Feedback Services

/**
 * Submit feedback for a health centre
 * @param {Object} feedbackData - The feedback data
 * @returns {Promise<string>} The feedback document ID
 */
export const submitFeedback = async (feedbackData) => {
  try {
    const feedbackRef = collection(db, 'feedback');
    const docRef = await addDoc(feedbackRef, {
      ...feedbackData,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error submitting feedback:', error);
    throw error;
  }
};

/**
 * Get feedback for a specific centre (admin only)
 * @param {string} centreId - The centre ID
 * @returns {Promise<Array>} Array of feedback documents
 */
export const getFeedbackByCentre = async (centreId) => {
  try {
    const q = query(
      collection(db, 'feedback'),
      where('centreId', '==', centreId)
    );
    const querySnapshot = await getDocs(q);
    const feedbackList = [];
    querySnapshot.forEach((doc) => {
      feedbackList.push({ id: doc.id, ...doc.data() });
    });
    return feedbackList;
  } catch (error) {
    console.error('Error getting feedback:', error);
    throw error;
  }
};

/**
 * Get all feedback (admin only)
 * @returns {Promise<Array>} Array of all feedback documents
 */
export const getAllFeedback = async () => {
  try {
    const collectionRef = collection(db, 'feedback');
    const querySnapshot = await getDocs(collectionRef);
    const feedbackList = [];
    querySnapshot.forEach((doc) => {
      feedbackList.push({ id: doc.id, ...doc.data() });
    });
    return feedbackList;
  } catch (error) {
    console.error('Error getting all feedback:', error);
    throw error;
  }
};
