import { ChangeEvent, useState } from 'react';

import PageHeader from 'src/content/Dashboards/Analytics/PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import FormSGBD from 'src/components/Forms/FormSGBD';
import FormFiles from 'src/components/Forms/FormFiles';
import FormSAP from 'src/components/Forms/FormSAP';
import FormStreaming from 'src/components/Forms/FormStreaming';
import Footer from 'src/components/Footer';
import {
  Grid,
  Tab,
  Tabs,
  Typography,
  Card,
  Box,
  // useTheme,
  styled,
  
} from '@mui/material';


import { useTranslation } from 'react-i18next';

const TabsContainerWrapper = styled(Box)(
  ({ theme }) => `
      padding: 0 ${theme.spacing(8)};
      position: relative;
      bottom: -1px;

      .MuiTabs-root {
        height: 44px;
        min-height: 44px;
      }

      .MuiTabs-scrollableX {
        overflow-x: auto !important;
      }

      .MuiTabs-indicator {
          min-height: 4px;
          height: 4px;
          box-shadow: none;
          bottom: -4px;
          background: none;
          border: 0;

          &:after {
            position: absolute;
            left: 50%;
            width: 28px;
            content: ' ';
            margin-left: -14px;
            background: ${theme.colors.primary.main};
            border-radius: inherit;
            height: 100%;
          }
      }

      .MuiTab-root {
          &.MuiButtonBase-root {
              height: 44px;
              min-height: 44px;
              background: ${theme.colors.alpha.white[50]};
              border: 1px solid ${theme.colors.alpha.black[10]};
              border-bottom: 0;
              position: relative;
              margin-right: ${theme.spacing(1)};
              font-size: ${theme.typography.pxToRem(14)};
              color: ${theme.colors.alpha.black[80]};
              border-bottom-left-radius: 0;
              border-bottom-right-radius: 0;

              .MuiTouchRipple-root {
                opacity: .1;
              }

              &:after {
                position: absolute;
                left: 0;
                right: 0;
                width: 100%;
                bottom: 0;
                height: 1px;
                content: '';
                background: ${theme.colors.alpha.black[10]};
              }

              &:hover {
                color: ${theme.colors.alpha.black[100]};
              }
          }

          &.Mui-selected {
              color: ${theme.colors.alpha.black[100]};
              background: ${theme.colors.alpha.white[100]};
              border-bottom-color: ${theme.colors.alpha.white[100]};

              &:after {
                height: 0;
              }
          }
      }
  `
);


function DashboardTasksContent() {
  const { t }: { t: any } = useTranslation();

  
  // const theme = useTheme();

  const [currentTab, setCurrentTab] = useState<string>('sgbd');

  const tabs = [
    { value: 'sgbd', label: t('SGBD') },
    { value: 'files', label: t('FILES') },
    { value: 'sap', label: t('SAP') },
    { value: 'streaming', label: t('STREAMING') }
  ];

  const handleTabsChange = (_event: ChangeEvent<any>, value: string): void => {
    setCurrentTab(value);
  };




  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <TabsContainerWrapper>
        <Tabs
          onChange={handleTabsChange}
          value={currentTab}
          variant="scrollable"
          scrollButtons="auto"
          textColor="primary"
          indicatorColor="primary"
        >
          {tabs.map((tab) => (
            <Tab key={tab.value} label={tab.label} value={tab.value} />
          ))}
        </Tabs>
      </TabsContainerWrapper>
      <Card
        variant="outlined"
        sx={{
          mx: 4
        }}
      >
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="stretch"
          spacing={0}
        >
          {currentTab === 'sgbd' && (
            <Grid item xs={12}>
              <Box
                sx={{
                  py: { xs: 3, md: 8, lg: 12 },
                  textAlign: 'center'
                }}
              >
                <Typography variant="h2">{t('Formulário SGBD')}</Typography>

                <FormSGBD />


              </Box>
            </Grid>
          )}
          {currentTab === 'files' && (
            <Grid item xs={12}>
              <Box
                sx={{
                  py: { xs: 3, md: 8, lg: 12 },
                  textAlign: 'center'
                }}
              >
                <Typography variant="h2">{t('Form files')}</Typography>

                <FormFiles /> 
 
              </Box>
            </Grid>
          )}
          {currentTab === 'sap' && (
            <Grid item xs={12}>
              <Box
                sx={{
                  py: { xs: 3, md: 8, lg: 12 },
                  textAlign: 'center'
                }}
              >
                <Typography variant="h2">{t('Form SAP')}</Typography>
                
                <FormSAP /> 


              </Box>
            </Grid>
          )}
          {currentTab === 'streaming' && (
            <Grid item xs={12}>
              <Box
                sx={{
                  py: { xs: 3, md: 8, lg: 12 },
                  textAlign: 'center'
                }}
              >
                <Typography variant="h2">{t('Form de Streaming')}</Typography>
                
                
                <FormStreaming />




              </Box>
            </Grid>
          )}
        </Grid>
      </Card>
      <Footer />
    </>
  );
}

export default DashboardTasksContent;
