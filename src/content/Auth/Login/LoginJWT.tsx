import * as Yup from 'yup';
import type { FC } from 'react';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
// import Link from 'src/components/Link';

import {
  Box,
  Button,
  Divider,
  FormHelperText,
  TextField,
  // Checkbox,
  // Typography,
  // FormControlLabel,
  CircularProgress,
  styled
} from '@mui/material';
import { useAuth } from 'src/hooks/useAuth';
import { useRefMounted } from 'src/hooks/useRefMounted';
import { useTranslation } from 'react-i18next';


const ImgWrapper = styled('img')(
  ({ theme }) => `
    margin-right: ${theme.spacing(1)};
`
);

export const LoginJWT: FC = (props) => {
  const { t }: { t: any } = useTranslation();
  // const { login } = useAuth() as any;
  const { login, signInWithGoogle } = useAuth() as any;
  const isMountedRef = useRefMounted();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: 'teste@teste.com.br',
      password: 'teste123',
      terms: true,
      submit: null
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(t('O e-mail fornecido deve ser um endereço de e-mail válido'))
        .max(255)
        .required(t('O campo de e-mail é obrigatório')),
      password: Yup.string()
        .max(255)
        .required(t('O campo de senha é necessária')),
      terms: Yup.boolean().oneOf(
        [true],
        t('Você deve concordar com nossos termos e condições')
      )
    }),
    onSubmit: async (values, helpers): Promise<void> => {
      try {
        await login(values.email, values.password);
        // await signInWithEmailAndPassword(values.email, values.password);

        if (isMountedRef()) {
          const backTo =
            (router.query.backTo as string) || '/dashboards/reports';
          router.push(backTo);
        }
      } catch (err) {
        console.error(err);
        if (isMountedRef()) {
          helpers.setStatus({ success: false });
          helpers.setErrors({ submit: err.message });
          helpers.setSubmitting(false);
        }
      }
    }
  });

  const handleGoogleClick = async (): Promise<void> => {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box {...props}>
      <Button
        fullWidth
        onClick={handleGoogleClick}
        size="large"
        variant="outlined"
      >
        <ImgWrapper alt="Google" src="/static/images/logo/google.svg" />
        {t('Faça login no Google')}
      </Button>
      <Divider
        sx={{
          mt: 4,
          mb: 2
        }}
      >
        {t('ou')}
      </Divider>
      <form noValidate onSubmit={formik.handleSubmit} >
        <TextField
          error={Boolean(formik.touched.email && formik.errors.email)}
          fullWidth
          margin="normal"
          autoFocus
          helperText={formik.touched.email && formik.errors.email}
          label={t('E-mail')}
          name="email"
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          type="email"
          value={formik.values.email}
          variant="outlined"
        />
        <TextField
          error={Boolean(formik.touched.password && formik.errors.password)}
          fullWidth
          margin="normal"
          helperText={formik.touched.password && formik.errors.password}
          label={t('Senha')}
          name="password"
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          type="password"
          value={formik.values.password}
          variant="outlined"
        />
        {/* <Box
          alignItems="center"
          display={{ xs: 'block', md: 'flex' }}
          justifyContent="space-between"
        >
          <Box display={{ xs: 'block', md: 'flex' }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formik.values.terms}
                  name="terms"
                  color="primary"
                  onChange={formik.handleChange}
                />
              }
              label={
                <>
                  <Typography variant="body2">
                    {t('Aceito os ghgfhf')}{' '}
                    <Link href="#">{t('termos e condições')}</Link>.
                  </Typography>
                </>
              }
            />
          </Box>
          <Link href="/auth/recover-password">
            <b>{t('Perdeu a senha')}</b>
          </Link>
        </Box> */}

        {Boolean(formik.touched.terms && formik.errors.terms) && (
          <FormHelperText error>{formik.errors.terms}</FormHelperText>
        )}

        <Button
          sx={{
            mt: 3
          }}
          color="primary"
          startIcon={
            formik.isSubmitting ? <CircularProgress size="1rem" /> : null
          }
          disabled={formik.isSubmitting}
          type="submit"
          fullWidth
          size="large"
          variant="contained"
        >
          {t('Entrar')}
        </Button>
      </form>
    </Box>
  );
};
