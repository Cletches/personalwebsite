import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase credentials missing. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Newsletter subscriber functions
 */

/**
 * Add a new subscriber to the database
 * @param {string} email - The subscriber's email address
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const addSubscriber = async (email) => {
  try {
    const { data, error } = await supabase
      .from('subscribers')
      .insert([{ email, is_active: true }])
      .select();

    if (error) {
      // Handle duplicate email error
      if (error.code === '23505') {
        return { success: false, error: 'This email is already subscribed!' };
      }
      throw error;
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error adding subscriber:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get all active subscribers
 * @returns {Promise<Array>}
 */
export const getSubscribers = async () => {
  try {
    const { data, error } = await supabase
      .from('subscribers')
      .select('*')
      .eq('is_active', true)
      .order('subscribed_at', { ascending: false });

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Unsubscribe a user
 * @param {string} email - The subscriber's email address
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const unsubscribe = async (email) => {
  try {
    const { data, error } = await supabase
      .from('subscribers')
      .update({ is_active: false })
      .eq('email', email)
      .select();

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('Error unsubscribing:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Delete a subscriber permanently
 * @param {string} email - The subscriber's email address
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const deleteSubscriber = async (email) => {
  try {
    const { error } = await supabase
      .from('subscribers')
      .delete()
      .eq('email', email);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('Error deleting subscriber:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get subscriber count
 * @returns {Promise<number>}
 */
export const getSubscriberCount = async () => {
  try {
    const { count, error } = await supabase
      .from('subscribers')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);

    if (error) throw error;

    return { success: true, count };
  } catch (error) {
    console.error('Error getting subscriber count:', error);
    return { success: false, error: error.message, count: 0 };
  }
};
