import { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ADMIN } from '@/constants/roles.constant'
import { protectedRoutes, publicRoutes } from '@/configs/routes.config'
import {
  AppRoute,
  AuthorityGuard,
  ProtectedRoute,
  PublicRoute,
} from '@/components/route'
import { Loading } from '@/components/shared'

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute />}>
        {protectedRoutes.map((route, index) => {
          return (
            <Route
              key={route.key + index}
              path={route.path}
              element={
                <AuthorityGuard
                  userAuthority={[ADMIN]}
                  authority={route.authority}
                >
                  <AppRoute component={route.component} />
                </AuthorityGuard>
              }
            />
          )
        })}
        <Route path="*" element={<Navigate replace to="/" />} />
      </Route>
      <Route path="/" element={<PublicRoute />}>
        {publicRoutes.map((route) => {
          return (
            <Route
              key={route.path}
              path={route.path}
              element={<AppRoute component={route.component} />}
            />
          )
        })}
      </Route>
    </Routes>
  )
}

const Views = () => {
  return (
    <Suspense
      fallback={
        <div className="loading-center bg-[#ffd6e0]">
          <Loading loading={true} spinnerClass="!text-[#2d1b24]" />
        </div>
      }
    >
      <AllRoutes />
    </Suspense>
  )
}

export default Views
