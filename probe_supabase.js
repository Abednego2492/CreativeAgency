const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key';

async function query(table) {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&limit=1`, {
        headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        }
    });
    if (!response.ok) {
        return { error: await response.text() };
    }
    return { data: await response.json() };
}

async function probe() {
    for (const table of ['users','products','orders','profiles','customers','admins','roles']) {
        console.log(`Probing ${table}...`);
        const result = await query(table);
        if (result.error) {
            console.log(`  Error: ${result.error}`);
        } else {
            console.log(`  Success! Sample data:`, result.data);
        }
    }
}

probe();
