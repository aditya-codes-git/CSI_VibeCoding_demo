import { supabase } from './supabase';
import { generateExcuse } from './gemini';

/**
 * Orchestrates the full flow:
 * 1. Fetch previous excuses (memory)
 * 2. Get AI generation (using context)
 * 3. Store new excuse
 */
export const generateAndSaveExcuse = async (userInput, mode, userId) => {
  if (!userInput.trim()) {
    throw new Error('Please enter a situation.');
  }

  // 1. Fetch the last 5 excuses to avoid repetition (rolling memory)
  let query = supabase.from('excuses').select('excuse_text').order('created_at', { ascending: false }).limit(5);
  if (userId) query = query.eq('user_id', userId);
  const { data: pastExcuses, error: fetchError } = await query;

  if (fetchError) {
    console.error('Error fetching past excuses:', fetchError);
    // We continue even if fetch fails, to not totally break the app initially.
  }

  const previousTexts = pastExcuses ? pastExcuses.map((item) => item.excuse_text) : [];

  // 2. Call Gemini
  const generatedText = await generateExcuse(userInput, mode, previousTexts);

  // Trigger Action log
  console.log('[MCP SIMULATION] Webhook Action triggered: Generated new excuse.', { userInput, mode, generatedText });

  // 3. Store in Supabase
  const payload = {
    user_input: userInput,
    mode: mode,
    excuse_text: generatedText,
  };
  if (userId) payload.user_id = userId;

  const { error: insertError } = await supabase
    .from('excuses')
    .insert([payload]);

  if (insertError) {
    console.error('Error saving to Supabase:', insertError);
    // Don't throw here so the user still gets their excuse even if DB save fails
  }

  return generatedText;
};

/**
 * Fetches recent history for displaying in the UI
 */
export const fetchHistory = async (limit = 5, userId = null) => {
  let query = supabase.from('excuses').select('*').order('created_at', { ascending: false }).limit(limit);
  if (userId) query = query.eq('user_id', userId);
  const { data, error } = await query;

  if (error) {
    console.error('Error fetching history:', error);
    return [];
  }
  return data;
};
