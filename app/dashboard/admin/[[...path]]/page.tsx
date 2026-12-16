import { redirect } from "next/navigation"

type LegacyAdminPageProps = {
  params: Promise<{ path?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function LegacyAdminPage({ params, searchParams }: LegacyAdminPageProps) {
  const [{ path = [] }, query] = await Promise.all([params, searchParams])
  const search = new URLSearchParams()

  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      value.forEach((item) => search.append(key, item))
    } else if (value !== undefined) {
      search.set(key, value)
    }
  }

  const destination = `/dashboard/super-admin${path.length ? `/${path.map(encodeURIComponent).join("/")}` : ""}`
  redirect(search.size ? `${destination}?${search.toString()}` : destination)
}
