import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET - Get a specific API key
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Supabase error:', error)
      if (error.code === 'PGRST116') {
        // No rows returned
        return NextResponse.json(
          { error: 'API key not found' },
          { status: 404 }
        )
      }
      return NextResponse.json(
        { error: 'Failed to fetch API key' },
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

    return NextResponse.json(transformedData)
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}

// PUT - Update an API key
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, isActive } = body

    // Build update object
    const updates: {
      name?: string
      is_active?: boolean
    } = {}

    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length === 0) {
        return NextResponse.json(
          { error: 'Name must be a non-empty string' },
          { status: 400 }
        )
      }
      updates.name = name.trim()
    }

    if (isActive !== undefined) {
      if (typeof isActive !== 'boolean') {
        return NextResponse.json(
          { error: 'isActive must be a boolean' },
          { status: 400 }
        )
      }
      updates.is_active = isActive
    }

    // Check if there are any updates
    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: 'No valid fields to update' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('api_keys')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      if (error.code === 'PGRST116') {
        // No rows returned
        return NextResponse.json(
          { error: 'API key not found' },
          { status: 404 }
        )
      }
      return NextResponse.json(
        { error: 'Failed to update API key' },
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

    return NextResponse.json(transformedData)
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}

// DELETE - Delete an API key
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // First check if the key exists
    const { data: existingKey, error: fetchError } = await supabase
      .from('api_keys')
      .select('id')
      .eq('id', id)
      .single()

    if (fetchError || !existingKey) {
      return NextResponse.json({ error: 'API key not found' }, { status: 404 })
    }

    // Delete the key
    const { error } = await supabase.from('api_keys').delete().eq('id', id)

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to delete API key' },
        { status: 500 }
      )
    }

    return NextResponse.json({ message: 'API key deleted successfully' })
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
