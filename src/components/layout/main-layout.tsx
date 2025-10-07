import Box from '@mui/material/Box'
import { FC, ReactNode } from 'react'
import { Footer } from '../footer'
import { Header } from '../header'

interface Props {
  children: ReactNode
}

const MainLayout: FC<Props> = ({ children }) => {
  return (
    <Box component="main">
      <Header />
      {children}
      <Footer />
    </Box>
  )
}

export default MainLayout
