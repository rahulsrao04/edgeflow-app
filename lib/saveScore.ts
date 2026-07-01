import { supabase } from './supabase';

export async function saveScore({
  level, entryScore, exitScore, patienceScore, trendScore,
  totalScore, profitPct, optimalProfitPct, buyPrice, sellPrice,
  trendCorrect, passed,
}: {
  level: number; entryScore: number; exitScore: number;
  patienceScore: number; trendScore: number; totalScore: number;
  profitPct: number; optimalProfitPct: number; buyPrice: number;
  sellPrice: number; trendCorrect?: boolean; passed: boolean;
}) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  const { data: existing } = await supabase
    .from('simulation_scores')
    .select('attempt_number')
    .eq('user_id', user.id)
    .eq('level', level)
    .order('attempt_number', { ascending: false })
    .limit(1);
  const attempt = existing?.length ? existing[0].attempt_number + 1 : 1;
  await supabase.from('simulation_scores').insert({
    user_id: user.id, level, attempt_number: attempt,
    entry_score: entryScore, exit_score: exitScore,
    patience_score: patienceScore, trend_score: trendScore,
    total_score: totalScore, profit_percentage: profitPct,
    optimal_profit_percentage: optimalProfitPct,
    buy_price: buyPrice, sell_price: sellPrice,
    trend_identified_correctly: trendCorrect ?? null, passed,
  });
  if (passed) {
    await supabase.from('user_progress')
      .update({ current_level: level })
      .eq('user_id', user.id)
      .lt('current_level', level);
  }
}

export async function updateStreak() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  const { data } = await supabase
    .from('user_progress')
    .select('streak_days, last_active')
    .eq('user_id', user.id)
    .single();
  if (!data) return;
  const today = new Date().toISOString().split('T')[0];
  if (data.last_active === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const newStreak = data.last_active === yesterday.toISOString().split('T')[0]
    ? data.streak_days + 1 : 1;
  await supabase.from('user_progress')
    .update({ streak_days: newStreak, last_active: today })
    .eq('user_id', user.id);
}