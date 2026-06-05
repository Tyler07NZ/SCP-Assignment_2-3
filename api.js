
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://urrrwbwjgnstlnnslaoo.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || process.env.SUPABASE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)

// Cached REST schema endpoint for the public scp_subjects table
const REST_SCHEMA_URL = `${supabaseUrl}/rest/v1/public.scp_subjects`

const TABLE_NAME = 'scp_subjects'
const SELECT_FIELDS = 'id,item,scp_class,description,containment'

function ensureSupabaseConfigured() {
  if (!supabaseKey) {
    throw new Error('Supabase key is not configured. Please set SUPABASE_KEY or VITE_SUPABASE_KEY in your environment.')
  }
}

function normalizeSubject(record) {
  return {
    id: record.id,
    item: record.item,
    class: record.scp_class ?? record.class,
    description: record.description ?? '',
    containment: record.containment ?? ''
  }
}

export async function getSubjects() {
  ensureSupabaseConfigured()

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(SELECT_FIELDS)
    .order('item', { ascending: true })

  if (error) {
    throw new Error(`Unable to load subjects: ${error.message}`)
  }

  return data.map(normalizeSubject)
}

export async function getSubject(id) {
  ensureSupabaseConfigured()

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(SELECT_FIELDS)
    .eq('id', id)
    .single()

  if (error) {
    throw new Error(`Unable to load subject ${id}: ${error.message}`)
  }

  return normalizeSubject(data)
}

export async function createSubject(subject) {
  ensureSupabaseConfigured()

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert([
      {
        item: subject.item,
        scp_class: subject.class,
        description: subject.description,
        containment: subject.containment
      }
    ])
    .select(SELECT_FIELDS)

  if (error) {
    throw new Error(`Unable to create subject: ${error.message}`)
  }

  return normalizeSubject(data[0])
}

export async function updateSubject(id, subject) {
  ensureSupabaseConfigured()

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({
      item: subject.item,
      scp_class: subject.class,
      description: subject.description,
      containment: subject.containment
    })
    .eq('id', id)
    .select(SELECT_FIELDS)

  if (error) {
    throw new Error(`Unable to update subject ${id}: ${error.message}`)
  }

  return normalizeSubject(data[0])
}

export async function deleteSubject(id) {
  ensureSupabaseConfigured()

  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('id', id)

  if (error) {
    throw new Error(`Unable to delete subject ${id}: ${error.message}`)
  }

  return true
}
