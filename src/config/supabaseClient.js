
import { createClient } from '@supabase/supabase-js'

const supabaseUrl ="https://ofcywijatujjdvfrvvca.supabase.co"
const supabaseKey = "sb_publishable_KcXN8-4Nx2TsL_wuiBMU-g_6gVdJWN4"

const supabase = createClient(supabaseUrl, supabaseKey)


export default supabase