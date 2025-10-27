import { supabase } from '../utils/supabaseClient';

export const ordersApi = {
  async create(orderData) {
    const { data, error } = await supabase
      .from('orders')
      .insert([orderData])
      .select()
      .single();

    if (error) throw new Error(`Supabase error (${error.code}): ${error.message}`);
    return data;
  },
};
