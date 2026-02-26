import { redirect } from 'next/navigation'

// Redirect to level 1 by default.
// The level overview page handles per-user progress on the client.
export default function CurriculumPage() {
  redirect('/curriculum/1')
}
