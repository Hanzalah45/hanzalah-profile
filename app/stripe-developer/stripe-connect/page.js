import { withSocial } from '@/lib/seo'
import JobPage, { jobMetadata } from '@/components/JobPage'
import { JOBS } from '@/lib/jobs'

export const metadata = withSocial(jobMetadata(JOBS.connect))

export default function Page() {
  return <JobPage job={JOBS.connect} />
}
