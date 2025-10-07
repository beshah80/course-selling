import IconArrowBack from '@mui/icons-material/ArrowBack'
import IconArrowForward from '@mui/icons-material/ArrowForward'
import { IconButton, useMediaQuery } from '@mui/material'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { styled, useTheme } from '@mui/material/styles'
import { FC } from 'react'
import Slider, { Settings } from 'react-slick'

import { CourseCardItem } from '../course'
import { data } from './popular-course.data'

interface SliderArrowArrow {
  onClick?: () => void
  type: 'next' | 'prev'
  className?: 'string'
}

const SliderArrow: FC<SliderArrowArrow> = (props) => {
  const { onClick, type, className } = props
  return (
    <IconButton
      sx={{
        backgroundColor: 'background.paper',
        color: 'primary.main',
        '&:hover': { backgroundColor: 'primary.main', color: 'primary.contrastText' },
        bottom: { xs: '-28px !important', md: '64px !important' },
        left: 'unset !important',
        right: type === 'prev' ? '90px !important' : '30px !important',
        zIndex: 10,
        boxShadow: 1,
      }}
      disableRipple
      color="inherit"
      onClick={onClick}
      className={className}
    >
      {type === 'next' ? <IconArrowForward sx={{ fontSize: 22 }} /> : <IconArrowBack sx={{ fontSize: 22 }} />}
    </IconButton>
  )
}

const StyledSlickContainer = styled('div')(() => ({
  position: 'relative',

  '& .slick-list': { marginLeft: '-30px', marginBottom: '24px' },
}))

const HomePopularCourse: FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const sliderConfig: Settings = {
    infinite: true,
    autoplay: true,
    speed: 300,
    slidesToShow: isMobile ? 1 : 2,
    slidesToScroll: 1,
    prevArrow: <SliderArrow type="prev" />,
    nextArrow: <SliderArrow type="next" />,
  }

  return (
    <Box id="popular-course" sx={{ py: 8, backgroundColor: 'background.paper' }}>
      <Container>
        <Typography
          component="h2"
          sx={{
            position: 'relative',
            fontSize: { xs: 32, md: 46 },
            mt: 2,
            mb: 4,
            lineHeight: 1,
            fontWeight: 'bold',
          }}
        >
          Popular Course
        </Typography>

        <StyledSlickContainer>
          <Slider {...sliderConfig}>
            {data.map((item, index) => (
              <Grid key={String(index)} item xs={12} md={6}>
                <CourseCardItem item={item} />
              </Grid>
            ))}
          </Slider>
        </StyledSlickContainer>
      </Container>
    </Box>
  )
}

export { HomePopularCourse }
export default HomePopularCourse
