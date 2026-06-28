import type { Metadata } from 'next'
import { BlogCategoryList } from '@/features/studentcorner/components/BlogCategoryList'

export const metadata: Metadata = {
  title: 'Education Notifications: List of All Notifications 2026-27 - Edu Plan Consultants',
  description: 'List of education board notifications in India including CBSE, ICSE, NIOS, JK Board, Kashmir University, JKBOSE and others.',
}

export default function NotificationsPage() {
  return <BlogCategoryList category="notifications" title="Notifications" pageBg="/images/innerbanner5.jpg" />
}
