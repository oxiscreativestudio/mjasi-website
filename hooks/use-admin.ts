import { useQuery } from '@tanstack/react-query'
import { adminApi, ActivityItem, OptionItem, QuickAction, StatsData } from '@/lib/api/admin'

export function useQuickActions() {
    return useQuery<QuickAction[]>({
        queryKey: ['admin', 'quick-actions'],
        queryFn: () => adminApi.getQuickActions(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useRecentActivity(limit: number = 5) {
    return useQuery<ActivityItem[]>({
        queryKey: ['admin', 'recent-activity', limit],
        queryFn: () => adminApi.getRecentActivity(limit),
        staleTime: 1000 * 60, // 1 minute
    })
}

export function useRoleOptions() {
    return useQuery<OptionItem[]>({
        queryKey: ['admin', 'options', 'roles'],
        queryFn: () => adminApi.getRoleOptions(),
        staleTime: 1000 * 60 * 60, // 1 hour
    })
}

export function useStatusOptions() {
    return useQuery<OptionItem[]>({
        queryKey: ['admin', 'options', 'statuses'],
        queryFn: () => adminApi.getStatusOptions(),
        staleTime: 1000 * 60 * 60, // 1 hour
    })
}

export function useManuscriptStats() {
    return useQuery<StatsData>({
        queryKey: ['admin', 'stats', 'manuscripts'],
        queryFn: () => adminApi.getManuscriptStats(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useReviewStats() {
    return useQuery<StatsData>({
        queryKey: ['admin', 'stats', 'reviews'],
        queryFn: () => adminApi.getReviewStats(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useTimeRangeOptions() {
    return useQuery<{ value: string; label: string }[]>({
        queryKey: ['admin', 'options', 'time-ranges'],
        queryFn: () => adminApi.getTimeRangeOptions(),
        staleTime: 1000 * 60 * 60 * 24, // 24 hours
    })
}
