import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Generate a random API key
function generateApiKey(): string {
  const prefix = 'sk_'
  const randomPart = Array.from(crypto.getRandomValues(new Uint8Array(32)))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
  return prefix + randomPart
}

// GET - List all API keys
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to fetch API keys' },
        { status: 500 }
      )
    }

    // Transform the data to match the expected format
    const transformedData = data.map((key) => ({
      id: key.id,
      name: key.name,
      key: key.key,
      createdAt: new Date(key.created_at).toISOString(),
      lastUsed: key.last_used
        ? new Date(key.last_used).toISOString()
        : undefined,
      isActive: key.is_active,
    }))

    return NextResponse.json(transformedData)
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}

// POST - Create a new API key
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name } = body

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    const newKey = generateApiKey()
    const createdAt = new Date().toISOString()

    const { data, error } = await supabase
      .from('api_keys')
      .insert({
        name: name.trim(),
        key: newKey,
        is_active: true,
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      // Check if it's a unique constraint violation
      if (error.code === '23505') {
        return NextResponse.json(
          { error: 'API key already exists. Please try again.' },
          { status: 409 }
        )
      }
      return NextResponse.json(
        { error: 'Failed to create API key' },
        { status: 500 }
      )
    }

    // Transform the response to match expected format
    const transformedData = {
      id: data.id,
      name: data.name,
      key: data.key,
      createdAt: new Date(data.created_at).toISOString(),
      lastUsed: data.last_used
        ? new Date(data.last_used).toISOString()
        : undefined,
      isActive: data.is_active,
    }

    return NextResponse.json(transformedData, { status: 201 })
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
