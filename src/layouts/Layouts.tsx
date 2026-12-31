import { Loading } from '@/components/shared'
import { Suspense, lazy, useMemo } from 'react'
import { LAYOUT_TYPE_DEFAULT } from '../constants/theme.constant'

const layouts = {
  default: lazy(() => import('./MainLayout')),
}

const Layout = () => {
  const AppLayout = useMemo(() => {
    return layouts[LAYOUT_TYPE_DEFAULT]
  }, [])

  return (
    <Suspense
      fallback={
        <div className="loading-center bg-[#ffd6e0]">
          <Loading loading={true} spinnerClass="!text-[#2d1b24]" />
        </div>
      }
    >
      <AppLayout />
    </Suspense>
  )
}

export default Layout
