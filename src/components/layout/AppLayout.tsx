import React from 'react'
import Header from '../../components/Header'
import type { HeaderProps } from '../../components/Header'
import AppFooter from './AppFooter'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { clearToast } from '../../store/uiSlice'
import { useEffect } from 'react'

interface AppLayoutProps {
  children: React.ReactNode
  headerProps: HeaderProps & { onAction: (msg: string) => void }
}

const AppLayout: React.FC<AppLayoutProps> = ({ children, headerProps }) => {
  const dispatch = useAppDispatch()
  const toast = useAppSelector((state) => state.ui.toast)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => dispatch(clearToast()), 2600)
    return () => clearTimeout(id)
  }, [dispatch, toast])

  return (
    <>
      <div className="nav-shell">
        <Header {...headerProps} />
      </div>
      <div className="page-wrapper">
        <main className="content">
          {children}
        </main>
        <AppFooter 
          onNav={headerProps.onNav} 
          onAction={headerProps.onAction} 
        />
      </div>
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}

export default AppLayout
