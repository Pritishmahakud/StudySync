import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { StudySync } from '@/components/study-sync'
import { auth } from '@/lib/auth'

export default async function Home({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const params = await searchParams
  let session = await auth.api.getSession({ headers: await headers() }).catch(() => null)

  // Demo / fallback student profile if explicitly exploring as demo
  if (!session?.user && params?.demo === 'true') {
    return (
      <StudySync
        user={{
          name: 'Asha Sharma',
          email: 'asha@studysync.edu',
          major: 'Computer Science & Engineering',
          image: null,
          createdAt: new Date().toISOString()
        }}
      />
    )
  }

  if (!session?.user) redirect('/auth')
  return (
    <StudySync
      user={{
        name: session.user.name,
        email: session.user.email,
        major: session.user.major,
        image: session.user.image,
        createdAt: session.user.createdAt
      }}
    />
  )
}
