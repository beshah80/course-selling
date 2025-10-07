import { FC, ReactElement, ReactNode } from 'react'

export type PageWithLayout<P = {}> = FC<P> & {
  getLayout?: (page: ReactElement) => ReactNode
}
