import Curtain from '@/components/Curtain'

export default function Template({ children }) {
  return (
    <>
      <Curtain />
      {children}
    </>
  )
}
