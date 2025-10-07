import IconArrowBack from '@mui/icons-material/ArrowBack'
import IconArrowForward from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import { styled, useTheme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import { FC } from 'react'
import Slider, { Settings } from 'react-slick'
import { MentorCardItem } from '../mentor'
import { data } from './mentors.data'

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

const HomeOurMentors: FC = () => {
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
    <Box id="our-mentors" sx={{ py: 10, backgroundColor: 'background.paper' }}>
      <Container>
        <Typography
          component="h2"
          sx={{
            position: 'relative',
            fontSize: { xs: 32, md: 46 },
            mt: 2,
            mb: 8,
            lineHeight: 1,
            fontWeight: 'bold',
          }}
        >
          Our Mentor
        </Typography>

        <StyledSlickContainer>
          <Slider {...sliderConfig}>
            {data.map((item, index) => (
              <MentorCardItem key={String(index)} item={item} />
            ))}
          </Slider>
        </StyledSlickContainer>
      </Container>
    </Box>
  )
}

export { HomeOurMentors }
export default HomeOurMentors
