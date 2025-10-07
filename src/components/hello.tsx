import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { FC } from 'react'

interface Props {
  name: string
}

const Hello: FC<Props> = ({ name }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <Typography>Hello {name}</Typography>
    </Box>
  )
}

export default Hello
