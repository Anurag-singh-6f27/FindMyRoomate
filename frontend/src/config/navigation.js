import {
  Bell, Building2, CircleDollarSign, ClipboardCheck, Compass, Heart, Home, LayoutDashboard,
  MessageCircle, Send, SlidersHorizontal, Users,
} from 'lucide-react'

// Single source of truth for the top navigation, the mobile drawer and the global search.
// Every page that used to live in the sidebar is listed here, nothing else decides what is shown.
//   to:      existing route (unchanged)
//   roles:   informational only. Route access is still enforced by <ProtectedRoute> in App.jsx.
export const NAV_GROUPS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, to: '/dashboard' },
  {
    id: 'discover', label: 'Discover', icon: Compass,
    items: [
      { label: 'Find Flatmates', to: '/flatmates', icon: Users },
      { label: 'Find Rooms', to: '/rooms', icon: Home },
      { divider: true },
      { label: 'Ideal Flatmate Questionnaire', to: '/find-ideal-flatmate', icon: SlidersHorizontal },
    ],
  },
  {
    id: 'connections', label: 'Connections', icon: Heart,
    items: [
      { label: 'Requests', to: '/requests', icon: Send },
      { label: 'Saved Profiles', to: '/saved', icon: Heart },
      { label: 'Messages', to: '/messages', icon: MessageCircle },
      { label: 'Notifications', to: '/notifications', icon: Bell },
    ],
  },
  {
    id: 'household', label: 'My Household', icon: Home,
    items: [
      { label: 'My Flat', to: '/my-flat', icon: Home },
      { label: 'Expenses', to: '/expenses', icon: CircleDollarSign },
      { label: 'Tasks & Chores', to: '/tasks', icon: ClipboardCheck },
    ],
  },
  {
    id: 'property', label: 'Property Management', icon: Building2,
    items: [
      { label: 'My Listings', to: '/listings', icon: Building2, roles: ['poster', 'admin'] },
    ],
  },
]

// Used by the "More" menu on the dashboard and by the profile menu.
export const ACCOUNT_LINKS = [
  { label: 'My Profile', to: '/profile' },
  { label: 'Settings', to: '/settings' },
]

export const isPathActive = (pathname, to) => pathname === to || pathname.startsWith(`${to}/`)

export const isGroupActive = (pathname, group) =>
  group.to ? isPathActive(pathname, group.to) : group.items.some(i => i.to && isPathActive(pathname, i.to))

// flat list of pages, used by search
export const NAV_PAGES = [
  ...NAV_GROUPS.flatMap(g => (g.to ? [{ label: g.label, to: g.to, icon: g.icon }] : g.items.filter(i => i.to))),
  { label: 'My Profile', to: '/profile', icon: Users },
  { label: 'Settings', to: '/settings', icon: Users },
]
