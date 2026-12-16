import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kbpuqqisikodjljoaula.supabase.co';
const supabaseKey = 'sb_publishable_bMy-9KzW90xbkD7mbNW1YQ_6WFAlqOD';

export const supabase = createClient(supabaseUrl, supabaseKey);