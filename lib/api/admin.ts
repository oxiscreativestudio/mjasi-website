import { api } from "../api"

export interface QuickAction {
  label: string
  icon: string
  href: string
  color: string
}

export interface ActivityItem {
  id: number
  action: string
  user: string
  time: string
  type: 'success' | 'info' | 'warning' | 'error'
  icon: string
}

export interface OptionItem {
  value: string
  label: string
  icon?: string
  color?: string
}

export interface StatsData {
  total: number
  data: Array<{
    label: string
    value: number
    color: string
  }>
}

export const adminApi = {
  // Get quick actions for admin dashboard
  async getQuickActions(): Promise<QuickAction[]> {
    return api.get<QuickAction[]>('/admin/quick-actions')
  },

  // Get recent activity
  async getRecentActivity(limit = 5): Promise<ActivityItem[]> {
    return api.get<ActivityItem[]>(`/admin/activity?limit=${limit}`)
  },

  // Get role options
  async getRoleOptions(): Promise<OptionItem[]> {
    return api.get<OptionItem[]>('/admin/options/roles')
  },

  // Get status options
  async getStatusOptions(): Promise<OptionItem[]> {
    return api.get<OptionItem[]>('/admin/options/statuses')
  },

  // Get manuscript statistics
  async getManuscriptStats(): Promise<StatsData> {
    return api.get<StatsData>('/admin/data/manuscripts')
  },

  // Get review statistics
  async getReviewStats(): Promise<StatsData> {
    return api.get<StatsData>('/admin/data/reviews')
  },

  // Get time range options
  async getTimeRangeOptions(): Promise<{value: string; label: string}[]> {
    return api.get<{value: string; label: string}[]>('/admin/options/time-ranges')
  }
}
