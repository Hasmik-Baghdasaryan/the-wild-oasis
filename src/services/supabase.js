import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://agunoduqznwhjcvphmsx.supabase.co";
const supabaseKey = "sb_publishable_Y7law2UxAdUxYLKH-O7wfQ_iaKUnB0z";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
