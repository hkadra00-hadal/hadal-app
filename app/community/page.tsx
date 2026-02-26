'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import DashboardNavbar from '@/app/components/DashboardNavbar'

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface ChatMessage {
  id: string
  roomId: string
  author: string
  content: string
  timestamp: number
  reactions: Record<string, string[]> // reactionType → userIds[]
  replyToId?: string
  replyToAuthor?: string
  replyToContent?: string
}

interface Room {
  id: string
  nameSo: string
  nameEn: string
  descriptionSo: string
  descriptionEn: string
}

interface HadalUser {
  name: string
  email: string
  level: number
}

/* ─── Rooms ──────────────────────────────────────────────────────────────── */
const ROOMS: Room[] = [
  {
    id: 'general',
    nameSo: 'Guud ahaan',
    nameEn: 'General',
    descriptionSo: 'Si xor ah u hadal — dhammaan mawduucyada',
    descriptionEn: 'Talk freely about anything',
  },
  {
    id: 'beginners',
    nameSo: 'Bilowga — Heer 1-3',
    nameEn: 'Beginners — Level 1-3',
    descriptionSo: 'Kuwa cusub ee English baranaya',
    descriptionEn: 'For those just starting out',
  },
  {
    id: 'elementary',
    nameSo: 'Aasaasiga — Heer 4-6',
    nameEn: 'Elementary — Level 4-6',
    descriptionSo: 'Dhisid aasaaska Ingiriisiga',
    descriptionEn: 'Building strong foundations',
  },
  {
    id: 'practice',
    nameSo: 'Dhaqanka Ingiriisiga',
    nameEn: 'Practice English',
    descriptionSo: 'Ingiriisi kaliya — ku dhaqan halkaan',
    descriptionEn: 'English only — practice here',
  },
  {
    id: 'somali-support',
    nameSo: 'Taageerada Soomaaliga',
    nameEn: 'Somali Support',
    descriptionSo: 'Su\'aalaha Soomaaliga ku weydii',
    descriptionEn: 'Ask questions in Somali',
  },
  {
    id: 'tips',
    nameSo: 'Talooyin iyo Xeeladaha',
    nameEn: 'Tips & Tricks',
    descriptionSo: 'La wadaag sida aad Ingiriisiga u baratay',
    descriptionEn: 'Share how you learn English',
  },
]

/* ─── Room icons ─────────────────────────────────────────────────────────── */
function RoomIcon({ id, size = 18 }: { id: string; size?: number }) {
  const icons: Record<string, React.ReactNode> = {
    general: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    beginners: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 22V12M3 7l9 5 9-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    elementary: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="18" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    practice: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    'somali-support': (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    tips: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2a7 7 0 017 7c0 3.1-2 5.7-4.8 6.6L14 22H10l-.2-6.4A7 7 0 0112 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 22h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  }
  return <>{icons[id] ?? icons.general}</>
}

/* ─── Seed messages ──────────────────────────────────────────────────────── */
const NOW = Date.now()
const SEED: Record<string, Omit<ChatMessage, 'id' | 'reactions'>[]> = {
  general: [
    { roomId: 'general', author: 'Faadumo', content: 'Assalamu Alaikum everyone! So happy to be part of this community.', timestamp: NOW - 3600000 * 6 },
    { roomId: 'general', author: 'Cumar', content: 'Wa alaikum assalam! This app is helping me a lot. I said "excuse me" at the shop yesterday — first time ever!', timestamp: NOW - 3600000 * 5 },
    { roomId: 'general', author: 'Hodan', content: 'That is such a big step Cumar! I remember being too shy to speak. Now I talk to my neighbours every day.', timestamp: NOW - 3600000 * 4, replyToAuthor: 'Cumar', replyToContent: 'This app is helping me a lot. I said "excuse me" at the shop yesterday — first time ever!' },
    { roomId: 'general', author: 'Axmed', content: 'Which lessons are most useful for you? I find the conversation practice the best.', timestamp: NOW - 3600000 * 3 },
    { roomId: 'general', author: 'Maryan', content: 'Vocabulary builder is my favourite. I practice while cooking canjeero!', timestamp: NOW - 3600000 * 2 },
    { roomId: 'general', author: 'Ibraahin', content: 'I just finished Level 1. Alhamdulillah. Feeling proud today!', timestamp: NOW - 3600000 },
    { roomId: 'general', author: 'Saynab', content: 'Mashallah Ibraahin! Level 2 is waiting for you. You can do it.', timestamp: NOW - 1800000, replyToAuthor: 'Ibraahin', replyToContent: 'I just finished Level 1. Alhamdulillah. Feeling proud today!' },
    { roomId: 'general', author: 'Cabdi', content: 'Does anyone practice with family at home? I teach my children what I learn each day.', timestamp: NOW - 600000 },
  ],
  beginners: [
    { roomId: 'beginners', author: 'Nasteho', content: 'Hello everyone. I started today. Very nervous but very excited!', timestamp: NOW - 7200000 },
    { roomId: 'beginners', author: 'Caasha', content: 'Welcome Nasteho! We all started exactly where you are. This is a safe place.', timestamp: NOW - 7000000, replyToAuthor: 'Nasteho', replyToContent: 'Hello everyone. I started today. Very nervous but very excited!' },
    { roomId: 'beginners', author: 'Guled', content: 'The greetings lesson was so good. I practice in the mirror every morning — Hello! How are you? Fine thank you!', timestamp: NOW - 5000000 },
    { roomId: 'beginners', author: 'Asad', content: 'How do you remember thirteen and thirty? I always mix them up.', timestamp: NOW - 4000000 },
    { roomId: 'beginners', author: 'Faadumo', content: 'ThirTEEN has a strong end sound — TEEN. ThirTY has a T in the middle. Say it slowly many times.', timestamp: NOW - 3500000, replyToAuthor: 'Asad', replyToContent: 'How do you remember thirteen and thirty? I always mix them up.' },
    { roomId: 'beginners', author: 'Ikraan', content: 'Colors lesson is my favourite! Red like my hijab. Blue like the sky. Very easy to remember!', timestamp: NOW - 2000000 },
    { roomId: 'beginners', author: 'Deeqa', content: 'I finished the body parts lesson. Now I can tell the doctor where it hurts. This is life-changing!', timestamp: NOW - 1000000 },
    { roomId: 'beginners', author: 'Mahad', content: 'Level 1 done! Starting Level 2 tomorrow. Please make dua for me!', timestamp: NOW - 300000 },
  ],
  elementary: [
    { roomId: 'elementary', author: 'Xiis', content: 'Past tense is confusing. I keep saying "I goed" but the correct is "I went". So many irregular verbs!', timestamp: NOW - 6000000 },
    { roomId: 'elementary', author: 'Farah', content: 'I made a list of irregular verbs and read them after Fajr every morning. It really helps!', timestamp: NOW - 5500000, replyToAuthor: 'Xiis', replyToContent: 'Past tense is confusing. I keep saying "I goed" but the correct is "I went".' },
    { roomId: 'elementary', author: 'Luul', content: 'I helped a lost person find the hospital yesterday — all in English! My hands were shaking but I did it!', timestamp: NOW - 4000000 },
    { roomId: 'elementary', author: 'Cabdiraxmaan', content: 'Mashallah Luul! That is real-life practice. The best kind.', timestamp: NOW - 3500000, replyToAuthor: 'Luul', replyToContent: 'I helped a lost person find the hospital yesterday — all in English!' },
    { roomId: 'elementary', author: 'Hana', content: 'Shopping vocabulary is so useful. I can now ask for prices and sizes without getting nervous.', timestamp: NOW - 2500000 },
    { roomId: 'elementary', author: 'Khadra', content: 'Level 5 modal verbs are very useful. Can, could, should, would — I use these every day now!', timestamp: NOW - 1500000 },
    { roomId: 'elementary', author: 'Ruqiya', content: 'How does everyone practice listening? I watch children\'s cartoons in English. Very helpful!', timestamp: NOW - 800000 },
    { roomId: 'elementary', author: 'Mustafe', content: 'Level 6 review done! Moving up. The progress feels real. Do not give up anyone!', timestamp: NOW - 200000 },
  ],
  practice: [
    { roomId: 'practice', author: 'Ifrah', content: 'Good morning everyone! English only in this room. How was your weekend?', timestamp: NOW - 7000000 },
    { roomId: 'practice', author: 'Yusuf', content: 'Good morning Ifrah! My weekend was great. I went to the grocery store and asked for help in English. It went well!', timestamp: NOW - 6500000, replyToAuthor: 'Ifrah', replyToContent: 'Good morning everyone! How was your weekend?' },
    { roomId: 'practice', author: 'Halima', content: 'Wonderful Yusuf! I spoke to my doctor in English. I explained my symptoms clearly. She understood everything!', timestamp: NOW - 5000000 },
    { roomId: 'practice', author: 'Muse', content: 'I spoke to my child\'s teacher this week — all in English. I was nervous but I did it!', timestamp: NOW - 4000000 },
    { roomId: 'practice', author: 'Amina', content: 'Can we practice a conversation? I will start: Hello! How are you today?', timestamp: NOW - 3000000 },
    { roomId: 'practice', author: 'Kadar', content: 'Hello Amina! I am doing very well, thank you for asking. And how are you?', timestamp: NOW - 2500000, replyToAuthor: 'Amina', replyToContent: 'Can we practice a conversation? Hello! How are you today?' },
    { roomId: 'practice', author: 'Amina', content: 'I am fine, thank you! It is a beautiful day, is it not?', timestamp: NOW - 2000000 },
    { roomId: 'practice', author: 'Sagal', content: 'Yes, the sun is shining today! Did you do anything special this week?', timestamp: NOW - 1000000 },
  ],
  'somali-support': [
    { roomId: 'somali-support', author: 'Cartan', content: 'Maxaa ka dhigan "I have been waiting for you"? Present perfect continuous ayaa i yaabishay.', timestamp: NOW - 8000000 },
    { roomId: 'somali-support', author: 'Luuliyo', content: 'Cartan — "Waan ku sugayay" — laakiin Ingiriisiga waxay muujinaysaa in falalku sii socdaan ilaa hadda. Present perfect continuous.', timestamp: NOW - 7500000, replyToAuthor: 'Cartan', replyToContent: 'Maxaa ka dhigan "I have been waiting for you"?' },
    { roomId: 'somali-support', author: 'Dulcie', content: 'Articles-ka a/an/the ayaa i adkaanaya. Soomaaliga ma lihin wax la mid ah.', timestamp: NOW - 6000000 },
    { roomId: 'somali-support', author: 'Xawo', content: 'Dulcie — Xeerka fudud: "a" marka markii ugu horeysa la sheego, "the" marka hore loo arko. "I saw a cat. The cat was black."', timestamp: NOW - 5000000, replyToAuthor: 'Dulcie', replyToContent: 'Articles-ka a/an/the ayaa i adkaanaya.' },
    { roomId: 'somali-support', author: 'Warsame', content: 'Macallin question: sidee loo kala garto "make" iyo "do"? Labaduba waxay u muuqdaan isku mid.', timestamp: NOW - 4000000 },
    { roomId: 'somali-support', author: 'Fadumo', content: '"Make" = samee wax cusub (make food, make a plan, make a mistake). "Do" = qaabso hawl (do homework, do the dishes, do your best). Casharada Level 2 ayaa si fiican u sharaxday!', timestamp: NOW - 3000000, replyToAuthor: 'Warsame', replyToContent: 'Sidee loo kala garto "make" iyo "do"?' },
    { roomId: 'somali-support', author: 'Isniino', content: 'Mahadsanid oo dhan! Bulshadan waa qaali. Imika English ma cabsanayno.', timestamp: NOW - 1500000 },
    { roomId: 'somali-support', author: 'Axmed', content: 'Sida loo yiraahdo: Hadal Soomaali ha noqoto guri, Ingiriisi ha noqoto guri kale. Labaduba waa kuwo sharafta leh.', timestamp: NOW - 600000 },
  ],
  tips: [
    { roomId: 'tips', author: 'Bile', content: 'Tip: I labeled everything in my house with English words. Door, window, chair, fridge. I see English everywhere now!', timestamp: NOW - 9000000 },
    { roomId: 'tips', author: 'Gacalo', content: 'Amazing tip Bile! I also set my phone to English. It forces me to read English all day without thinking about it.', timestamp: NOW - 8000000, replyToAuthor: 'Bile', replyToContent: 'I labeled everything in my house with English words.' },
    { roomId: 'tips', author: 'Bahsan', content: 'Tip: Repeat new words 3 times immediately. Then use in a sentence. Then use in real life the same day.', timestamp: NOW - 7000000 },
    { roomId: 'tips', author: 'Nadifo', content: 'I watch one English YouTube video per day. I pause and repeat. Shadowing technique. Very powerful for pronunciation!', timestamp: NOW - 5000000 },
    { roomId: 'tips', author: 'Mukhtar', content: 'Do not translate everything to Somali in your head. Try to think in English. Start small: "I am hungry. I need food."', timestamp: NOW - 4000000 },
    { roomId: 'tips', author: 'Hibo', content: 'Sleep trick: Before sleeping, review 5 words you learned today. The brain processes them during sleep. It really works!', timestamp: NOW - 3000000 },
    { roomId: 'tips', author: 'Aden', content: 'Most important: be patient with yourself. You are not failing. You are growing. Every word you learn is a victory.', timestamp: NOW - 2000000 },
    { roomId: 'tips', author: 'Idil', content: 'Celebrate small wins! You understood one sentence today? That is a win. You spoke to a stranger? That is huge!', timestamp: NOW - 800000 },
  ],
}

/* ─── Reactions ──────────────────────────────────────────────────────────── */
const REACTIONS = [
  {
    key: 'thumbs-up',
    label: 'Wanaag',
    svg: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zm-7 11H4.72A1.72 1.72 0 013 18.28V11a1.72 1.72 0 011.72-1.72H7v11z"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: 'heart',
    label: 'Jaceyl',
    svg: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: 'star',
    label: 'Xiddig',
    svg: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

/* ─── Storage helpers ────────────────────────────────────────────────────── */
const CHAT_KEY = 'hadal_chat'

function loadMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(CHAT_KEY)
    return raw ? (JSON.parse(raw) as ChatMessage[]) : []
  } catch {
    return []
  }
}

function saveMessages(msgs: ChatMessage[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(CHAT_KEY, JSON.stringify(msgs))
}

function initMessages(): ChatMessage[] {
  const stored = loadMessages()
  // Only use stored if it has messages from the 6 current rooms
  const validRoomIds = ROOMS.map((r) => r.id)
  const hasValid = stored.some((m) => validRoomIds.includes(m.roomId))
  if (stored.length > 0 && hasValid) return stored

  const seeded: ChatMessage[] = []
  for (const [roomId, msgs] of Object.entries(SEED)) {
    for (const msg of msgs) {
      seeded.push({
        ...msg,
        id: `seed-${roomId}-${msg.timestamp}`,
        reactions: {},
        replyToId: undefined,
      })
    }
  }
  saveMessages(seeded)
  return seeded
}

/* ─── Time formatting ────────────────────────────────────────────────────── */
function formatTime(ts: number): string {
  const diff = Date.now() - ts
  if (diff < 60000) return 'Hadda'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}d`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}s`
  return `${Math.floor(diff / 86400000)}mln`
}

/* ─── Avatar ─────────────────────────────────────────────────────────────── */
const AVATAR_COLORS = [
  { bg: '#A8D5E2', text: '#6B4C2A' },
  { bg: '#C4A882', text: '#FAFAF8' },
  { bg: '#7EC8E3', text: '#6B4C2A' },
  { bg: '#6B4C2A', text: '#F5ECD7' },
  { bg: '#F5ECD7', text: '#6B4C2A' },
]

function getAvatarColor(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

/* ─── Community Page ─────────────────────────────────────────────────────── */
export default function CommunityPage() {
  const [user, setUser] = useState<HadalUser | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [currentRoom, setCurrentRoom] = useState('general')
  const [input, setInput] = useState('')
  const [replyTo, setReplyTo] = useState<{ id: string; author: string; content: string } | null>(null)
  const [onlineCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(ROOMS.map((r) => [r.id, Math.floor(Math.random() * 30) + 12]))
  )
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const userName = user?.name ?? 'You'
  const totalOnline = Object.values(onlineCounts).reduce((a, b) => a + b, 0)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('hadal_user')
      if (raw) setUser(JSON.parse(raw) as HadalUser)
    } catch {}
    setMessages(initMessages())
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, currentRoom])

  const roomMessages = messages.filter((m) => m.roomId === currentRoom)
  const currentRoomData = ROOMS.find((r) => r.id === currentRoom)!

  function getUnreadCount(roomId: string): number {
    return messages.filter(
      (m) => m.roomId === roomId && m.timestamp > Date.now() - 7200000 && m.author !== userName
    ).length
  }

  function sendMessage() {
    const text = input.trim()
    if (!text) return
    const msg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      roomId: currentRoom,
      author: userName,
      content: text,
      timestamp: Date.now(),
      reactions: {},
      replyToId: replyTo?.id,
      replyToAuthor: replyTo?.author,
      replyToContent: replyTo?.content,
    }
    const updated = [...messages, msg]
    setMessages(updated)
    saveMessages(updated)
    setInput('')
    setReplyTo(null)
  }

  function toggleReaction(msgId: string, key: string) {
    const updated = messages.map((m) => {
      if (m.id !== msgId) return m
      const users = m.reactions[key] ?? []
      const already = users.includes(userName)
      return {
        ...m,
        reactions: {
          ...m.reactions,
          [key]: already ? users.filter((u) => u !== userName) : [...users, userName],
        },
      }
    })
    setMessages(updated)
    saveMessages(updated)
  }

  function startReply(msg: ChatMessage) {
    setReplyTo({ id: msg.id, author: msg.author, content: msg.content })
    inputRef.current?.focus()
  }

  function cancelReply() {
    setReplyTo(null)
  }

  function handleLogout() {
    localStorage.removeItem('hadal_user')
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-warm-white flex flex-col">
      <DashboardNavbar userName={userName} onLogout={handleLogout} />

      {/* ── Page layout ── */}
      <div className="flex-1 flex flex-col" style={{ height: 'calc(100vh - 80px)' }}>
        {/* ── Top bar: breadcrumb + online count ── */}
        <div className="bg-sand border-b border-sandy-brown/20 px-5 md:px-10 py-3 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-sm text-deep-brown/50">
            <Link href="/dashboard" className="hover:text-deep-brown" style={{ transition: 'opacity 0.15s' }}>
              Dashboard
            </Link>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M4.5 2.5L7.5 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-deep-brown font-semibold" lang="so">Bulshada</span>
          </nav>

          {/* Online count */}
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-blue animate-pulse" />
            <span className="font-body text-xs font-semibold text-deep-brown/70">
              <span lang="so">{totalOnline} xubin online</span>
            </span>
            <span className="font-body text-xs text-deep-brown/35 hidden sm:inline" lang="en">· {totalOnline} members online</span>
          </div>
        </div>

        {/* ── Main content: sidebar + chat ── */}
        <div className="flex-1 flex min-h-0 overflow-hidden mx-auto w-full max-w-6xl px-4 py-4 gap-4">

          {/* ── Room sidebar ── */}
          <aside className="w-56 flex-shrink-0 hidden md:flex flex-col gap-0.5">
            <p className="font-body text-[10px] font-bold text-deep-brown/40 uppercase tracking-widest px-3 mb-2">
              Qolalka / Rooms
            </p>
            {ROOMS.map((room) => {
              const unread = getUnreadCount(room.id)
              const active = room.id === currentRoom
              return (
                <button
                  key={room.id}
                  onClick={() => setCurrentRoom(room.id)}
                  className={`
                    group w-full text-left px-3 py-3 rounded-xl flex items-center gap-3
                    ${active
                      ? 'bg-deep-brown text-sand'
                      : 'text-deep-brown/70 hover:bg-sand hover:text-deep-brown'
                    }
                  `}
                  style={{ transition: 'opacity 0.15s' }}
                >
                  <span className={`flex-shrink-0 ${active ? 'text-sand' : 'text-deep-brown/50 group-hover:text-deep-brown'}`}>
                    <RoomIcon id={room.id} size={17} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`font-body text-xs truncate leading-tight ${active ? 'font-bold text-sand' : 'font-semibold'}`} lang="so">
                      {room.nameSo}
                    </p>
                    <p className={`font-body text-[10px] leading-tight mt-0.5 ${active ? 'text-sand/60' : 'text-deep-brown/35'}`} lang="en">
                      {onlineCounts[room.id]} online
                    </p>
                  </div>
                  {unread > 0 && !active && (
                    <span className="w-5 h-5 rounded-full bg-sky-blue text-deep-brown text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                      {unread > 9 ? '9+' : unread}
                    </span>
                  )}
                </button>
              )
            })}

            {/* Community info card */}
            <div className="mt-auto pt-4 border-t border-sandy-brown/15">
              <div className="px-3 py-3 bg-sand rounded-xl border border-sandy-brown/20">
                <p className="font-body text-xs font-semibold text-deep-brown leading-tight" lang="so">
                  Bulshadeena
                </p>
                <p className="font-body text-[10px] text-deep-brown/50 mt-0.5" lang="en">
                  Both languages welcome. English Practice room is English only.
                </p>
              </div>
            </div>
          </aside>

          {/* ── Chat area ── */}
          <div
            className="flex-1 flex flex-col min-w-0 rounded-2xl border border-sandy-brown/20 overflow-hidden"
            style={{ boxShadow: '0 4px 24px rgba(107,76,42,0.07)' }}
          >
            {/* Room header */}
            <div className="px-5 py-3.5 border-b border-sandy-brown/20 bg-sand/70 flex items-center justify-between gap-3 flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-deep-brown">
                  <RoomIcon id={currentRoom} size={20} />
                </span>
                <div>
                  <p className="font-body font-bold text-sm text-deep-brown leading-tight" lang="so">
                    {currentRoomData.nameSo}
                  </p>
                  <p className="font-body text-xs text-deep-brown/50 leading-tight" lang="en">
                    {currentRoomData.descriptionEn} · {onlineCounts[currentRoom]} online
                  </p>
                </div>
              </div>

              {/* Mobile room picker */}
              <select
                value={currentRoom}
                onChange={(e) => setCurrentRoom(e.target.value)}
                className="md:hidden font-body text-xs px-2 py-1.5 rounded-lg border border-sandy-brown/30 bg-white text-deep-brown focus:outline-none"
                aria-label="Switch room"
              >
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.id}>{r.nameEn}</option>
                ))}
              </select>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5 bg-white">
              {roomMessages.map((msg) => {
                const isOwn = msg.author === userName
                const avatar = getAvatarColor(msg.author)
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Avatar */}
                    <div
                      className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-body text-xs font-bold"
                      style={{ backgroundColor: avatar.bg, color: avatar.text }}
                      aria-hidden="true"
                    >
                      {msg.author[0].toUpperCase()}
                    </div>

                    <div className={`flex flex-col gap-1 max-w-[72%] ${isOwn ? 'items-end' : 'items-start'}`}>
                      {!isOwn && (
                        <p className="font-body text-xs font-semibold text-deep-brown/60 px-1">{msg.author}</p>
                      )}

                      {/* Reply quote */}
                      {msg.replyToContent && (
                        <div className={`px-3 py-1.5 rounded-xl border-l-2 border-sandy-brown bg-sand/60 max-w-full ${isOwn ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}>
                          <p className="font-body text-[10px] font-semibold text-deep-brown/60 mb-0.5">
                            {msg.replyToAuthor}
                          </p>
                          <p className="font-body text-xs text-deep-brown/60 leading-snug line-clamp-2">
                            {msg.replyToContent}
                          </p>
                        </div>
                      )}

                      {/* Message bubble */}
                      <div
                        className={`px-4 py-2.5 rounded-2xl font-body text-sm leading-relaxed ${
                          isOwn
                            ? 'bg-sky-blue text-deep-brown rounded-tr-sm'
                            : 'bg-sand text-deep-brown rounded-tl-sm'
                        }`}
                      >
                        {msg.content}
                      </div>

                      {/* Reactions + time + reply button */}
                      <div className={`flex items-center gap-1.5 flex-wrap ${isOwn ? 'flex-row-reverse' : ''}`}>
                        {REACTIONS.map((rt) => {
                          const count = (msg.reactions[rt.key] ?? []).length
                          const reacted = (msg.reactions[rt.key] ?? []).includes(userName)
                          return (
                            <button
                              key={rt.key}
                              onClick={() => toggleReaction(msg.id, rt.key)}
                              aria-label={rt.label}
                              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] border ${
                                reacted
                                  ? 'bg-ocean-light/40 border-ocean-light text-deep-brown'
                                  : 'bg-white border-sandy-brown/20 text-deep-brown/40 hover:border-sandy-brown/50 hover:text-deep-brown/70'
                              }`}
                              style={{ transition: 'opacity 0.15s' }}
                            >
                              {rt.svg}
                              {count > 0 && <span className="font-semibold">{count}</span>}
                            </button>
                          )
                        })}
                        <button
                          onClick={() => startReply(msg)}
                          className="font-body text-[11px] text-deep-brown/40 hover:text-deep-brown px-1"
                          style={{ transition: 'opacity 0.15s' }}
                        >
                          <span lang="so">Jawaab</span>
                        </button>
                        <span className="font-body text-[10px] text-deep-brown/30">{formatTime(msg.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                )
              })}

              {roomMessages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-sand border border-sandy-brown/20 flex items-center justify-center mb-4 text-deep-brown/40">
                    <RoomIcon id={currentRoom} size={24} />
                  </div>
                  <p className="font-body text-sm font-semibold text-deep-brown/50 mb-1" lang="so">
                    Hadal ma jiro weli. Adigu billow!
                  </p>
                  <p className="font-body text-xs text-deep-brown/35" lang="en">
                    No messages yet — be the first to say something!
                  </p>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* ── Reply preview ── */}
            {replyTo && (
              <div className="px-4 py-2 border-t border-sandy-brown/20 bg-sand/60 flex items-start gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-body text-[10px] font-bold text-deep-brown/60 mb-0.5">
                    <span lang="so">Jawaabaya</span> {replyTo.author}
                  </p>
                  <p className="font-body text-xs text-deep-brown/50 truncate">{replyTo.content}</p>
                </div>
                <button
                  onClick={cancelReply}
                  className="text-deep-brown/40 hover:text-deep-brown flex-shrink-0 p-0.5"
                  aria-label="Cancel reply"
                  style={{ transition: 'opacity 0.15s' }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            )}

            {/* ── Input ── */}
            <div className="px-4 py-3 border-t border-sandy-brown/20 bg-white flex-shrink-0">
              <div className="flex gap-2 items-end">
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                    placeholder={currentRoom === 'practice' ? 'Write in English only...' : 'Wax ku qor... / Write something...'}
                    className="w-full px-4 py-3 rounded-xl border border-sandy-brown/30 bg-sand font-body text-sm text-deep-brown placeholder:text-deep-brown/30 focus:outline-none focus:border-sky-blue"
                    style={{ transition: 'border-color 0.15s' }}
                    aria-label="Message input"
                  />
                </div>
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="flex items-center gap-2 px-5 py-3 bg-deep-brown text-sand rounded-xl font-body text-sm font-semibold hover:bg-deep-brown/85 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed flex-shrink-0"
                  style={{ transition: 'opacity 0.15s, transform 0.15s' }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M14 2L2 7.5L7 9M14 2L9 14L7 9M14 2L7 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span lang="so" className="hidden sm:inline">Dir</span>
                </button>
              </div>
              <p className="font-body text-[10px] text-deep-brown/35 mt-1.5 px-1">
                {currentRoom === 'practice'
                  ? 'English only in this room · Ingiriisi kaliya qolkan'
                  : 'Labada luqadood waa la soo dhoweynayaa · Both languages welcome'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
