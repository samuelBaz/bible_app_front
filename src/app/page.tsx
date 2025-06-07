"use client"

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
const Home = () => {

  const route = useRouter()

  return (
    <Box
      sx={{
        width: '100vw', height: '100vh',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          position: 'fixed',
          bottom: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          display: 'flex',
          gap: '20px'
        }}
      >
        <Box
          sx={{
            width: '150px',
            border: '2px solid #D4AF37',
            backgroundColor: 'transparent',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '5px',
            borderRadius: '15px',
            boxShadow: '0 4px 8px rgba(212,175,55,0.3)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 6px 12px rgba(212,175,55,0.4)',
              borderColor: '#FFD700',
            }
          }}
          onClick={() => {
            route.push('/bible')
          }}
        >
          <Box
            width={'140px'}
            component="img"
            src="/bible.svg"
            alt="Rect"
          />
        </Box>
        <Box
          sx={{
            width: '150px',
            border: '2px solid #D4AF37',
            backgroundColor: 'transparent',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '5px',
            borderRadius: '15px',
            boxShadow: '0 4px 8px rgba(212,175,55,0.3)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 6px 12px rgba(212,175,55,0.4)',
              borderColor: '#FFD700',
            }
          }}
          onClick={() => {
            route.push('/verde')
          }}
        >
          <Box
            width={'130px'}
            component="img"
            src="/himnario.svg"
            alt="Rect"
          />
        </Box>
      </Box>
      <Box
        width={'50vw'}
        marginTop={2}
        component="img"
        src="/rect.svg"
        alt="Rect"
      />
      <Box sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <Box
          height={'60vh'}
          marginLeft={7.5}
          component="img"
          src="/rect_vert.svg"
          alt="Rect"
        />
        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
          }}>
          <Box
            height={'45vh'}
            component="img"
            src="/logo_light.svg"
            alt="Logo"
          />
          <Typography fontSize={47} fontWeight={300} fontFamily={'Roboto'}>
            IGLESIA EVANGELICA PENTECOSTAL
          </Typography>
          <Typography fontSize={74} fontWeight={900} fontFamily={'Roboto'}>
            JESUCRISTO LA VID VERDADERA
          </Typography>
        </Box>
        <Box
          height={'35vh'}
          marginRight={7.5}
          component="img"
          src="/rect_vert.svg"
          alt="Rect"
        />
      </Box>
      
      <Box
        width={'95vw'}
        marginBottom={2}
        component="img"
        src="/rect_bottom.svg"
        alt="Rect"
      />
    </Box>
  );
};

export default Home;
