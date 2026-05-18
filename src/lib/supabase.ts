import { createClient } from '@supabase/supabase-js'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Browser client (for client components)
export const createBrowserClient = () => createClientComponentClient()

// Simple anon client for public operations
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: 'customer' | 'staff' | 'admin'
          avatar_url: string | null
          created_at: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          icon: string | null
          sort_order: number
          created_at: string
        }
      }
      menu_items: {
        Row: {
          id: string
          category_id: string | null
          name: string
          description: string | null
          price: number
          image_url: string | null
          is_available: boolean
          is_veg: boolean
          is_featured: boolean
          quantity_available: number | null
          created_at: string
          updated_at: string
        }
      }
      cafe_tables: {
        Row: {
          id: number
          name: string
          status: 'available' | 'occupied' | 'reserved'
          capacity: number
        }
      }
      orders: {
        Row: {
          id: string
          table_id: number
          customer_session: string | null
          status: 'received' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled'
          subtotal: number
          tip_amount: number
          tax_amount: number
          total: number
          payment_method: 'online' | 'pay_at_reception'
          payment_status: 'pending' | 'paid' | 'failed'
          notes: string | null
          is_editable: boolean
          edit_deadline: string | null
          created_at: string
          updated_at: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          menu_item_id: string | null
          name: string
          price: number
          quantity: number
          instructions: string | null
          created_at: string
        }
      }
    }
  }
}
