import {
  Box,
  Card,
 
  // Typography,
  Container,
  
  styled
} from '@mui/material';
import Head from 'next/head';
import { useAuth } from 'src/hooks/useAuth';
import { Guest } from 'src/components/Guest';
import { LoginFirebaseAuth } from 'src/content/Auth/Login/LoginFirebaseAuth';

import { LoginJWT } from 'src/content/Auth/Login/LoginJWT';

import { LoginGoogle } from 'src/content/Auth/Login/LoginGoogle';


// import { useTranslation } from 'react-i18next';
import Logo from 'src/components/LogoSign';
import BaseLayout from 'src/layouts/BaseLayout';

const MainContent = styled(Box)(
  () => `
    height: 100%;
    display: flex;
    flex: 1;
    flex-direction: column;
`
);

const TopWrapper = styled(Box)(
  () => `
  display: flex;
  width: 100%;
  flex: 1;
  padding: 20px;
`
);

function LoginBasic() {
  const { method } = useAuth() as any;
  // const { t }: { t: any } = useTranslation();
  // const router = useRouter();
  // const { demo } = router.query;

  return (
    <>
      <Head>
        <title>Login - Basic</title>
      </Head>
      <MainContent>
        <TopWrapper>
          <Container maxWidth="sm">
            <Logo />
            <Card
              sx={{
                mt: 3,
                px: 4,
                pt: 5,
                pb: 3
              }}
            >
              {/* <Box>
                <Typography
                  variant="h2"
                  sx={{
                    mb: 1
                  }}
                >
                  {t('Login')}
                </Typography>
                <Typography
                  variant="h4"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={{
                    mb: 3
                  }}
                >
                  {t('')}
                </Typography>
              </Box> */}

              {method === 'FirebaseAuth' && <LoginFirebaseAuth />}
              
              {method === 'JWT' && <LoginJWT />}
              
              {method === 'LoginGoogle' && <LoginGoogle/>}
              
             
            
              {/* {method !== 'FirebaseAuth' && (
                <></>
                // <Tooltip
                //   title={t('Used only for the live preview demonstration !')}
                // >
                //   <Alert severity="warning">
                //     Use <b>demo@example.com</b> e a senha <b>TokyoPass1@</b>
                //   </Alert>
                // </Tooltip>
              )} */}
            </Card>
         
          </Container>
        </TopWrapper>
      </MainContent>
    </>
  );
}

LoginBasic.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default LoginBasic;
