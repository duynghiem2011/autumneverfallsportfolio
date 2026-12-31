import { lazy } from 'react'
import { Routes } from '../../@types/routes'

const appsRoute: Routes = [
  {
    key: 'app.home',
    path: '/',
    component: lazy(() => import('@/views/Home')),
    authority: [],
  },
  {
    key: 'app.video',
    path: '/video/:id',
    component: lazy(() => import('@/views/Video')),
    authority: [],
  },
]

export default appsRoute
