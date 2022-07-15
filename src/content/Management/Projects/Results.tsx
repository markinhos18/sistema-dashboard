import {
  FC,
  ChangeEvent,
  MouseEvent,
  useState,
  // ReactElement,
  // Ref,
  // forwardRef
} from 'react';
import PropTypes from 'prop-types';
import {
  Avatar,
  Autocomplete,
  Box,
  Card,
  Checkbox,
  Grid,
  // Slide,
  Divider,
  Tooltip,
  IconButton,
  InputAdornment,
  MenuItem,
  AvatarGroup,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableContainer,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  LinearProgress,
  TextField,
  Button,
  Typography,
  Dialog,
  FormControl,
  Select,
  InputLabel,
  Zoom,
  // CardMedia,
  // lighten,
  styled,
  CardContent,
  Tabs,
  Tab,

 
  DialogTitle,
  Alert,
  Chip,
  DialogContent,
  ListItem,
  List,
  ListItemText,
  CircularProgress,
  useTheme,
  
  // Chip,
  // List,
  // ListItem,
  // ListItemAvatar,
  // ListItemText,
  // useTheme,
  // Pagination,
  // CardActions,
  

} from '@mui/material';
import Link from 'src/components/Link';


import * as Yup from 'yup';
import { Formik } from 'formik';
import { wait } from 'src/utils/wait';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

// import { TransitionProps } from '@mui/material/transitions';
// import CloseIcon from '@mui/icons-material/Close';
import type { Project, ProjectStatus } from 'src/models/project';
import { useTranslation } from 'react-i18next';
// import clsx from 'clsx';
import LaunchTwoToneIcon from '@mui/icons-material/LaunchTwoTone';
import SourceTwoToneIcon from '@mui/icons-material/SourceTwoTone';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import StopTwoToneIcon from '@mui/icons-material/StopTwoTone';
import CodeTwoToneIcon from '@mui/icons-material/CodeTwoTone';
import Label from 'src/components/Label';
import BulkActions from './BulkActions';
import SearchTwoToneIcon from '@mui/icons-material/SearchTwoTone';
import GridViewTwoToneIcon from '@mui/icons-material/GridViewTwoTone';
import TableRowsTwoToneIcon from '@mui/icons-material/TableRowsTwoTone';
// import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { useSnackbar } from 'notistack';
import { formatDistance, format } from 'date-fns';
// import Text from 'src/components/Text';

import DatePicker from '@mui/lab/DatePicker';
import { useDropzone } from 'react-dropzone';

// import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import CloudUploadTwoToneIcon from '@mui/icons-material/CloudUploadTwoTone';
import CloseTwoToneIcon from '@mui/icons-material/CloseTwoTone';
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';

// import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';

// import PendingTwoToneIcon from '@mui/icons-material/PendingTwoTone';
// import LocalFireDepartmentTwoToneIcon from '@mui/icons-material/LocalFireDepartmentTwoTone';
// import TimerTwoToneIcon from '@mui/icons-material/TimerTwoTone';
// import NotificationsActiveTwoToneIcon from '@mui/icons-material/NotificationsActiveTwoTone';
// import InsertInvitationTwoToneIcon from '@mui/icons-material/InsertInvitationTwoTone';
// import MarkEmailReadTwoToneIcon from '@mui/icons-material/MarkEmailReadTwoTone';





const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });




const TabsContainerWrapper = styled(CardContent)(
  ({ theme }) => `
      background-color: ${theme.colors.alpha.black[5]};
`
);

// const AvatarSuccess = styled(Avatar)(
//   ({ theme }) => `
//       background-color: ${theme.colors.success.lighter};
//       color: ${theme.colors.success.main};
//       width: ${theme.spacing(4)};
//       height: ${theme.spacing(4)};
//       margin-right: ${theme.spacing(1)};
// `
// );

// const AvatarPending = styled(Avatar)(
//   ({ theme }) => `
//       background-color: ${theme.colors.warning.lighter};
//       color: ${theme.colors.warning.main};
//       width: ${theme.spacing(10)};
//       height: ${theme.spacing(10)};
//       margin: 0 auto ${theme.spacing(2)};

//       .MuiSvgIcon-root {
//         font-size: ${theme.typography.pxToRem(42)};
//       }
// `
// );

// const AvatarEvents = styled(Avatar)(
//   ({ theme }) => `
//       background-color: ${theme.colors.info.lighter};
//       color: ${theme.colors.info.main};
//       width: ${theme.spacing(10)};
//       height: ${theme.spacing(10)};
//       margin: 0 auto ${theme.spacing(2)};

//       .MuiSvgIcon-root {
//         font-size: ${theme.typography.pxToRem(42)};
//       }
// `
// );

// const AvatarInfo = styled(Avatar)(
//   ({ theme }) => `
//       background-color: ${theme.colors.info.lighter};
//       color: ${theme.colors.info.main};
//       width: ${theme.spacing(4)};
//       height: ${theme.spacing(4)};
//       margin-right: ${theme.spacing(1)};
// `
// );

// const IconButtonWrapper = styled(IconButton)(
//   ({ theme }) => `
//       color: ${theme.colors.alpha.black[70]};
      
//       &:hover {
//         color: ${theme.colors.alpha.black[100]};
//       }
// `
// );




const BoxUploadWrapper = styled(Box)(
  ({ theme }) => `
    border-radius: ${theme.general.borderRadius};
    padding: ${theme.spacing(3)};
    background: ${theme.colors.alpha.black[5]};
    border: 1px dashed ${theme.colors.alpha.black[30]};
    outline: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: ${theme.transitions.create(['border', 'background'])};
    &:hover {
      background: ${theme.colors.alpha.white[100]};
      border-color: ${theme.colors.primary.main};
    }
`
);

const EditorWrapper = styled(Box)(
  ({ theme }) => `
    .ql-editor {
      min-height: 100px;
    }
    .ql-toolbar.ql-snow {
      border-top-left-radius: ${theme.general.borderRadius};
      border-top-right-radius: ${theme.general.borderRadius};
    }
    .ql-toolbar.ql-snow,
    .ql-container.ql-snow {
      border-color: ${theme.colors.alpha.black[30]};
    }
    .ql-container.ql-snow {
      border-bottom-left-radius: ${theme.general.borderRadius};
      border-bottom-right-radius: ${theme.general.borderRadius};
    }
    &:hover {
      .ql-toolbar.ql-snow,
      .ql-container.ql-snow {
        border-color: ${theme.colors.alpha.black[50]};
      }
    }
`
);

const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.primary.lighter};
    color: ${theme.colors.primary.main};
    width: ${theme.spacing(7)};
    height: ${theme.spacing(7)};
`
);

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.success.light};
    width: ${theme.spacing(7)};
    height: ${theme.spacing(7)};
`
);

const AvatarDanger = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.error.light};
    width: ${theme.spacing(7)};
    height: ${theme.spacing(7)};
`
);

const projectTags = [
  { title: 'Development' },
  { title: 'Design Project' },
  { title: 'Marketing Research' },
  { title: 'Software' }
];




// const DialogWrapper = styled(Dialog)(
//   () => `
//       .MuiDialog-paper {
//         overflow: visible;
//       }
// `
// );

// const AvatarError = styled(Avatar)(
//   ({ theme }) => `
//       background-color: ${theme.colors.error.lighter};
//       color: ${theme.colors.error.main};
//       width: ${theme.spacing(12)};
//       height: ${theme.spacing(12)};

//       .MuiSvgIcon-root {
//         font-size: ${theme.typography.pxToRem(45)};
//       }
// `
// );

// const CardWrapper = styled(Card)(
//   ({ theme }) => `

//   position: relative;
//   overflow: visible;

//   &::after {
//     content: '';
//     position: absolute;
//     width: 100%;
//     height: 100%;
//     top: 0;
//     left: 0;
//     border-radius: inherit;
//     z-index: 1;
//     transition: ${theme.transitions.create(['box-shadow'])};
//   }
      
//     &.Mui-selected::after {
//       box-shadow: 0 0 0 3px ${theme.colors.primary.main};
//     }
//   `
// );

// const ButtonError = styled(Button)(
//   ({ theme }) => `
//      background: ${theme.colors.error.main};
//      color: ${theme.palette.error.contrastText};

//      &:hover {
//         background: ${theme.colors.error.dark};
//      }
//     `
// );

// const IconButtonError = styled(IconButton)(
//   ({ theme }) => `
//      background: ${theme.colors.error.lighter};
//      color: ${theme.colors.error.main};
//      padding: ${theme.spacing(0.75)};

//      &:hover {
//       background: ${lighten(theme.colors.error.lighter, 0.4)};
//      }
// `
// );

interface ResultsProps {
  projects: Project[];
}

interface Filters {
  status?: ProjectStatus;
}

// const Transition = forwardRef(function Transition(
//   props: TransitionProps & { children: ReactElement<any, any> },
//   ref: Ref<unknown>
// ) {
//   return <Slide direction="down" ref={ref} {...props} />;
// });

const getProjectStatusLabel = (projectStatus: ProjectStatus): JSX.Element => {
  const map = {
    not_started: {
      text: 'Not started',
      color: 'error'
    },
    in_progress: {
      text: 'In progress',
      color: 'info'
    },
    completed: {
      text: 'Completed',
      color: 'success'
    }
  };

  const { text, color }: any = map[projectStatus];

  return <Label color={color}>{text}</Label>;
};

const applyFilters = (
  projects: Project[],
  query: string,
  filters: Filters
): Project[] => {
  return projects.filter((project) => {
    let matches = true;

    if (query) {
      const properties = ['name'];
      let containsQuery = false;

      properties.forEach((property) => {
        if (project[property].toLowerCase().includes(query.toLowerCase())) {
          containsQuery = true;
        }
      });

      if (filters.status && project.status !== filters.status) {
        matches = false;
      }

      if (!containsQuery) {
        matches = false;
      }
    }

    Object.keys(filters).forEach((key) => {
      const value = filters[key];

      if (value && project[key] !== value) {
        matches = false;
      }
    });

    return matches;
  });
};

const applyPagination = (
  projects: Project[],
  page: number,
  limit: number
): Project[] => {
  return projects.slice(page * limit, page * limit + limit);
};

const Results: FC<ResultsProps> = ({ projects }) => {
  const [selectedItems, setSelectedProjects] = useState<string[]>([]);
  const { t }: { t: any } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();

 
  const [open, setOpen] = useState(false);
 
  
  const members = [
    {
      avatar: '/static/images/avatars/1.jpg',
      name: 'Maren Lipshutz'
    },
    {
      avatar: '/static/images/avatars/2.jpg',
      name: 'Zain Vetrovs'
    },
    {
      avatar: '/static/images/avatars/3.jpg',
      name: 'Hanna Siphron'
    },
    {
      avatar: '/static/images/avatars/4.jpg',
      name: 'Cristofer Aminoff'
    },
    {
      avatar: '/static/images/avatars/5.jpg',
      name: 'Maria Calzoni'
    }
  ];

  const {
    acceptedFiles,
    isDragActive,
    isDragAccept,
    isDragReject,
    getRootProps,
    getInputProps
  } = useDropzone({
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg']
    }
  });

  const files = acceptedFiles.map((file, index) => (
    <ListItem disableGutters component="div" key={index}>
      <ListItemText primary={file.name} />
      <b>{file.size} bytes</b>
      <Divider />
    </ListItem>
  ));

  const [value, setValue] = useState<Date | null>(null);

  const handleCreateProjectOpen = () => {
    setOpen(true);
  };

  const handleCreateProjectClose = () => {
    setOpen(false);
  };

  const handleCreateProjectSuccess = () => {
    enqueueSnackbar(t('A new project has been created successfully'), {
      variant: 'success',
      anchorOrigin: {
        vertical: 'top',
        horizontal: 'right'
      },
      TransitionComponent: Zoom
    });

    setOpen(false);
  };



  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);
  const [query, setQuery] = useState<string>('');
  const [filters, setFilters] = useState<Filters>({
    status: null
  });

  const projectVS = [
    { title: 'Operações' },
    { title: 'Ecomm' },
    { title: 'Franqueado' },
   
  ];

  const projectEngenharia = [
    { title: 'Back' },
    { title: 'Front' },
    { title: 'Business' },
   
  ];

  const projectTecnologia = [
    { title: 'SQL Server' },
    { title: 'Postgres' },
    { title: 'Files' },
   
  ];

  const statusOptions = [
    {
      id: 'all',
      name: 'All'
    },
    {
      id: 'not_started',
      name: t('Not started')
    },
    {
      id: 'completed',
      name: t('Completed')
    },
    {
      id: 'in_progress',
      name: t('In Progress')
    }
  ];

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>): void => {
    event.persist();
    setQuery(event.target.value);
  };

  const handleStatusChange = (e: ChangeEvent<HTMLInputElement>): void => {
    let value = null;

    if (e.target.value !== 'all') {
      value = e.target.value;
    }

    setFilters((prevFilters) => ({
      ...prevFilters,
      status: value
    }));
  };

  const handleSelectAllProjects = (
    event: ChangeEvent<HTMLInputElement>
  ): void => {
    setSelectedProjects(
      event.target.checked ? projects.map((project) => project.id) : []
    );
  };

  const handleSelectOneProject = (
    _event: ChangeEvent<HTMLInputElement>,
    projectId: string
  ): void => {
    if (!selectedItems.includes(projectId)) {
      setSelectedProjects((prevSelected) => [...prevSelected, projectId]);
    } else {
      setSelectedProjects((prevSelected) =>
        prevSelected.filter((id) => id !== projectId)
      );
    }
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const filteredProjects = applyFilters(projects, query, filters);
  const paginatedProjects = applyPagination(filteredProjects, page, limit);
  const selectedBulkActions = selectedItems.length > 0;
  const selectedSomeProjects =
    selectedItems.length > 0 && selectedItems.length < projects.length;
  const selectedAllProjects = selectedItems.length === projects.length;

  const [toggleView, setToggleView] = useState<string | null>('table_view');

  const handleViewOrientation = (
    _event: MouseEvent<HTMLElement>,
    newValue: string | null
  ) => {
    setToggleView(newValue);
  };

  // const [openConfirmDelete, setOpenConfirmDelete] = useState(false);

  // const handleConfirmDelete = () => {
  //   setOpenConfirmDelete(true);
  // };

  // const closeConfirmDelete = () => {
  //   setOpenConfirmDelete(false);
  // };

  // const handleDeleteCompleted = () => {
  //   setOpenConfirmDelete(false);

  //   enqueueSnackbar(t('The projects has been deleted successfully'), {
  //     variant: 'success',
  //     anchorOrigin: {
  //       vertical: 'top',
  //       horizontal: 'right'
  //     },
  //     TransitionComponent: Zoom
  //   });
  // };


  const theme = useTheme();

  // const handleDelete = () => {
  //   enqueueSnackbar(t('You clicked on delete!'), {
  //     variant: 'error'
  //   });
  // };

  // const handleClick = () => {
  //   enqueueSnackbar(t('You clicked on the chip!'), {
  //     variant: 'success'
  //   });
  // };

  const [currentTab, setCurrentTab] = useState<string>('producao');

  const tabs = [
    { value: 'producao', label: t('Produção') },
    { value: 'desenvolvimento', label: t('Desenvolvimento') },
    
  ];



  const handleTabsChange = (_event: ChangeEvent<any>, value: string): void => {
    setCurrentTab(value);
  };


  



  return (
    <>

      <Card>
     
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
        <Divider />

        {currentTab === 'producao' && (
          <>
            <Card
              sx={{ p: 1, mb: 0}}
            >
                <Grid container spacing={2}>


                  
                  <Grid item xs={12} display="none">
                    <Box p={1}>
                      <TextField
                        sx={{
                          m: 0
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchTwoToneIcon />
                            </InputAdornment>
                          )
                        }}
                        onChange={handleQueryChange}
                        placeholder={t('Search by project name...')}
                        value={query}
                        fullWidth
                        variant="outlined"
                      />
                    </Box>
                  </Grid>


                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <Autocomplete
                        multiple
                        sx={{
                          m: 0
                        }}
                        limitTags={2}
                        // @ts-ignore
                        getOptionLabel={(option) => option.title}
                        options={projectVS}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            variant="outlined"
                            label={t('VS')}
                            placeholder={t('Select VS...')}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <Autocomplete
                        multiple
                        sx={{
                          m: 0
                        }}
                        limitTags={2}
                        // @ts-ignore
                        getOptionLabel={(option) => option.title}
                        options={projectEngenharia}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            variant="outlined"
                            label={t('Engenharia')}
                            placeholder={t('Select Engenharia...')}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <Autocomplete
                        multiple
                        sx={{
                          m: 0
                        }}
                        limitTags={2}
                        // @ts-ignore
                        getOptionLabel={(option) => option.title}
                        options={projectTecnologia}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            variant="outlined"
                            label={t('Tecnologia')}
                            placeholder={t('Select Tecnologia...')}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel>{t('Status')}</InputLabel>
                        <Select
                          value={filters.status || 'all'}
                          onChange={handleStatusChange}
                          label={t('Status')}
                        >
                          {statusOptions.map((statusOption) => (
                            <MenuItem key={statusOption.id} value={statusOption.id}>
                              {statusOption.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={3}
                    display="none"
                    justifyContent={{ xs: 'center', md: 'flex-end' }}
                    
                  >
                    <Box p={1}>
                      <ToggleButtonGroup
                        value={toggleView}
                        exclusive
                        onChange={handleViewOrientation}
                      >
                        <ToggleButton disableRipple value="table_view">
                          <TableRowsTwoToneIcon />
                        </ToggleButton>
                        <ToggleButton disableRipple value="grid_view">
                          <GridViewTwoToneIcon />
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </Box>
                  </Grid>
                </Grid>
            </Card>

            {toggleView === 'table_view' && (
              <Card>
                {selectedBulkActions && (
                  <Box p={2}>
                    <BulkActions />
                  </Box>
                )}
                {!selectedBulkActions && (
                  <Box
                    p={2}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box>
                      <Typography component="span" variant="subtitle1">
                        {t('Showing')}:
                      </Typography>{' '}
                      <b>{paginatedProjects.length}</b> <b>{t('Consulta Job')}</b>
                    </Box>
                    <TablePagination
                      component="div"
                      count={filteredProjects.length}
                      onPageChange={handlePageChange}
                      onRowsPerPageChange={handleLimitChange}
                      page={page}
                      rowsPerPage={limit}
                      rowsPerPageOptions={[5, 10, 15]}
                    />
                  </Box>
                )}
                <Divider />

                {paginatedProjects.length === 0 ? (
                  <>
                    <Typography
                      sx={{
                        py: 10
                      }}
                      variant="h3"
                      fontWeight="normal"
                      color="text.secondary"
                      align="center"
                    >
                      {t(
                        "We couldn't find any projects matching your search criteria"
                      )}
                    </Typography>
                  </>
                ) : (
                  <>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell padding="checkbox">
                              <Checkbox
                                checked={selectedAllProjects}
                                indeterminate={selectedSomeProjects}
                                onChange={handleSelectAllProjects}
                              />
                            </TableCell>
                            <TableCell>{t('Name')}</TableCell>
                            <TableCell>{t('Tags')}</TableCell>
                            <TableCell>{t('Time Left')}</TableCell>
                            <TableCell>{t('Members')}</TableCell>
                            <TableCell>{t('Progress')}</TableCell>
                            <TableCell>{t('Status')}</TableCell>
                            <TableCell align="center">{t('Actions')}</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {paginatedProjects.map((project) => {
                            const isProjectSelected = selectedItems.includes(
                              project.id
                            );
                            return (
                              <TableRow
                                hover
                                key={project.id}
                                selected={isProjectSelected}
                              >
                                <TableCell padding="checkbox">
                                  <Checkbox
                                    checked={isProjectSelected}
                                    onChange={(event) =>
                                      handleSelectOneProject(event, project.id)
                                    }
                                    value={isProjectSelected}
                                  />
                                </TableCell>
                                <TableCell>
                                  <Typography noWrap variant="h5">
                                    {project.name}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  {project.tags.map((value) => {
                                    return (
                                      <span key={value}>
                                        <Link href="#">{value}</Link>,{' '}
                                      </span>
                                    );
                                  })}
                                </TableCell>
                                <TableCell>
                                  <Typography
                                    noWrap
                                    variant="subtitle1"
                                    color="text.primary"
                                  >
                                    {t('Due')}
                                    <b>
                                      {' '}
                                      {formatDistance(
                                        project.startDate,
                                        project.dueDate,
                                        {
                                          addSuffix: true
                                        }
                                      )}
                                    </b>
                                  </Typography>
                                  <Typography noWrap color="text.secondary">
                                    {t('Started')}:{' '}
                                    {format(project.dueDate, 'MMMM dd yyyy')}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Box display="flex" justifyContent="flex-start">
                                    {project.memberIds.length > 0 && (
                                      <AvatarGroup max={4}>
                                        {project.memberIds.map((member) => (
                                          <Tooltip
                                            arrow
                                            placement="top"
                                            key={member.id}
                                            title={member.name}
                                          >
                                            <Avatar
                                              sx={{
                                                width: 30,
                                                height: 30
                                              }}
                                              key={member.id}
                                              src={member.avatar}
                                            />
                                          </Tooltip>
                                        ))}
                                      </AvatarGroup>
                                    )}
                                  </Box>
                                </TableCell>
                                <TableCell align="center">
                                  <Box
                                    sx={{
                                      minWidth: 175
                                    }}
                                    display="flex"
                                    alignItems="center"
                                  >
                                    <LinearProgress
                                      sx={{
                                        flex: 1,
                                        mr: 1
                                      }}
                                      value={project.progress}
                                      color="primary"
                                      variant="determinate"
                                    />
                                    <Typography variant="subtitle1">
                                      {project.progress}%
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  <Typography noWrap>
                                    {getProjectStatusLabel(project.status)}
                                  </Typography>
                                </TableCell>
                                <TableCell align="center">
                                  <Typography noWrap>
                                    <Tooltip title={t('Edit')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <EditTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Stop')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <StopTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Composer')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <SourceTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Code Review')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <CodeTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Produtizar')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <LaunchTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    {/* <Tooltip title={t('Delete')} arrow>
                                      <IconButton
                                        onClick={handleConfirmDelete}
                                        color="primary"
                                      >
                                        <DeleteTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip> */}
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    <Box p={2}>
                      <TablePagination
                        component="div"
                        count={filteredProjects.length}
                        onPageChange={handlePageChange}
                        onRowsPerPageChange={handleLimitChange}
                        page={page}
                        rowsPerPage={limit}
                        rowsPerPageOptions={[5, 10, 15]}
                      />
                    </Box>
                  </>
                )}
              </Card>
            )}
            {toggleView === 'grid_view' && (
              <>
                {paginatedProjects.length !== 0 && (
                  <Card
                    sx={{
                      p: 2,
                      mb: 3
                    }}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <>
                        <Box display="flex" alignItems="center">
                          <Tooltip
                            arrow
                            placement="top"
                            title={t('Select all projects')}
                          >
                            <Checkbox
                              checked={selectedAllProjects}
                              indeterminate={selectedSomeProjects}
                              onChange={handleSelectAllProjects}
                            />
                          </Tooltip>
                        </Box>
                        {selectedBulkActions && (
                          <Box flex={1} pl={2}>
                            <BulkActions />
                          </Box>
                        )}
                        {!selectedBulkActions && (
                          <TablePagination
                            component="div"
                            count={filteredProjects.length}
                            onPageChange={handlePageChange}
                            onRowsPerPageChange={handleLimitChange}
                            page={page}
                            rowsPerPage={limit}
                            rowsPerPageOptions={[5, 10, 15]}
                          />
                        )}
                      </>
                    </Box>
                  </Card>
                )}
                {paginatedProjects.length === 0 ? (
                  <Typography
                    sx={{
                      py: 10
                    }}
                    variant="h3"
                    fontWeight="normal"
                    color="text.secondary"
                    align="center"
                  >
                    {t("We couldn't find any projects matching your search criteria")}
                  </Typography>
                ) : (
                  <>
                    {/* <Grid container spacing={3}>
                      {paginatedProjects.map((project) => {
                        const isProjectSelected = selectedItems.includes(project.id);

                        return (
                          <Grid item xs={12} sm={6} md={4} key={project.name}>
                            <CardWrapper
                              className={clsx({
                                'Mui-selected': isProjectSelected
                              })}
                            >
                              <Box
                                sx={{
                                  position: 'relative',
                                  zIndex: '2'
                                }}
                              >
                                <Box
                                  pl={2}
                                  py={1}
                                  pr={1}
                                  display="flex"
                                  alignItems="center"
                                  justifyContent="space-between"
                                >
                                  <Box>
                                    <Typography component="span">
                                      <b>{t('Tags')}:</b>{' '}
                                    </Typography>
                                    {project.tags.map((value) => {
                                      return (
                                        <span key={value}>
                                          <Link href="#">{value}</Link>,{' '}
                                        </span>
                                      );
                                    })}
                                  </Box>
                                  <Checkbox
                                    checked={isProjectSelected}
                                    onChange={(event) =>
                                      handleSelectOneProject(event, project.id)
                                    }
                                    value={isProjectSelected}
                                  />
                                </Box>
                                <Divider />
                                <CardMedia
                                  sx={{
                                    minHeight: 180
                                  }}
                                  image={project.screenshot}
                                />
                                <Divider />
                                <Box p={2}>
                                  {getProjectStatusLabel(project.status)}

                                  <Typography
                                    sx={{
                                      mt: 2
                                    }}
                                    variant="h4"
                                    gutterBottom
                                  >
                                    {project.name}
                                  </Typography>

                                  <Typography noWrap variant="subtitle2">
                                    {project.description}
                                  </Typography>
                                </Box>
                                <Box
                                  px={2}
                                  display="flex"
                                  alignItems="flex-end"
                                  justifyContent="space-between"
                                >
                                  <Box>
                                    <Typography variant="subtitle2">
                                      {t('Started')}:{' '}
                                    </Typography>
                                    <Typography variant="h5">
                                      {format(project.dueDate, 'MMMM dd yyyy')}
                                    </Typography>
                                  </Box>
                                  <Box>
                                    <Typography variant="subtitle2">
                                      {t('Due in')}:{' '}
                                      <Text color="black">
                                        {formatDistance(
                                          project.startDate,
                                          project.dueDate,
                                          {
                                            addSuffix: true
                                          }
                                        )}{' '}
                                        days
                                      </Text>
                                    </Typography>
                                  </Box>
                                </Box>

                                <Box px={2} pb={2} display="flex" alignItems="center">
                                  <LinearProgress
                                    sx={{
                                      flex: 1,
                                      mr: 1
                                    }}
                                    value={project.progress}
                                    color="primary"
                                    variant="determinate"
                                  />
                                  <Typography variant="subtitle1">
                                    {project.progress}%
                                  </Typography>
                                </Box>
                                <Divider />
                                <Box
                                  p={2}
                                  display="flex"
                                  alignItems="center"
                                  justifyContent="space-between"
                                >
                                  <Box display="flex" justifyContent="flex-start">
                                    {project.memberIds.length > 0 && (
                                      <AvatarGroup max={4}>
                                        {project.memberIds.map((member) => (
                                          <Tooltip
                                            arrow
                                            placement="top"
                                            key={member.id}
                                            title={member.name}
                                          >
                                            <Avatar
                                              sx={{
                                                width: 30,
                                                height: 30
                                              }}
                                              key={member.id}
                                              src={member.avatar}
                                            />
                                          </Tooltip>
                                        ))}
                                      </AvatarGroup>
                                    )}
                                  </Box>
                                  <Box>
                                    <Button
                                      sx={{
                                        mr: 1
                                      }}
                                      size="small"
                                      variant="contained"
                                      color="primary"
                                    >
                                      {t('Edit')}
                                    </Button>
                                    <Tooltip title={t('Delete')} arrow>
                                      <IconButtonError
                                        onClick={handleConfirmDelete}
                                        color="primary"
                                      >
                                        <DeleteTwoToneIcon fontSize="small" />
                                      </IconButtonError>
                                    </Tooltip>
                                  </Box>
                                </Box>
                              </Box>
                            </CardWrapper>
                          </Grid>
                        );
                      })}
                    </Grid> */}
                    <Card
                      sx={{
                        p: 2,
                        mt: 3,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <Box>
                        <Typography component="span" variant="subtitle1">
                          {t('Showing')}
                        </Typography>{' '}
                        <b>{limit}</b> {t('of')} <b>{filteredProjects.length}</b>{' '}
                        <b>{t('projects')}</b>
                      </Box>
                      <TablePagination
                        component="div"
                        count={filteredProjects.length}
                        onPageChange={handlePageChange}
                        onRowsPerPageChange={handleLimitChange}
                        page={page}
                        rowsPerPage={limit}
                        labelRowsPerPage=""
                        rowsPerPageOptions={[5, 10, 15]}
                      />
                    </Card>
                  </>
                )}
              </>
            )}
            {!toggleView && (
              <Card
                sx={{
                  textAlign: 'center',
                  p: 3
                }}
              >
                <Typography
                  align="center"
                  variant="h4"
                  fontWeight="normal"
                  color="text.secondary"
                  sx={{
                    my: 5
                  }}
                  gutterBottom
                >
                  {t(
                    'Choose between table or grid views for displaying the projects list.'
                  )}
                </Typography>
              </Card>
            )}

            {/* <DialogWrapper
              open={openConfirmDelete}
              maxWidth="sm"
              fullWidth
              TransitionComponent={Transition}
              keepMounted
              onClose={closeConfirmDelete}
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexDirection="column"
                p={5}
              >
                <AvatarError>
                  <CloseIcon />
                </AvatarError>

                <Typography
                  align="center"
                  sx={{
                    pt: 4,
                    px: 6
                  }}
                  variant="h3"
                >
                  {t('Do you really want to delete this project')}?
                </Typography>

                <Typography
                  align="center"
                  sx={{
                    pt: 2,
                    pb: 4,
                    px: 6
                  }}
                  fontWeight="normal"
                  color="text.secondary"
                  variant="h4"
                >
                  {t("You won't be able to revert after deletion")}
                </Typography>

                <Box>
                  <Button
                    variant="text"
                    size="large"
                    sx={{
                      mx: 1
                    }}
                    onClick={closeConfirmDelete}
                  >
                    {t('Cancel')}
                  </Button>
                  <ButtonError
                    onClick={handleDeleteCompleted}
                    size="large"
                    sx={{
                      mx: 1,
                      px: 3
                    }}
                    variant="contained"
                  >
                    {t('Delete')}
                  </ButtonError>
                </Box>
              </Box>
            </DialogWrapper> */}

            <Dialog
              fullWidth
              maxWidth="md"
              open={open}
              onClose={handleCreateProjectClose}
            >
              <DialogTitle
                sx={{
                  p: 3
                }}
              >
                <Typography variant="h4" gutterBottom>
                  {t('Create new project')}
                </Typography>
                <Typography variant="subtitle2">
                  {t('Use this dialog window to add a new project')}
                </Typography>
              </DialogTitle>
              <Formik
                initialValues={{
                  title: '',
                  submit: null
                }}
                validationSchema={Yup.object().shape({
                  title: Yup.string()
                    .max(255)
                    .required(t('The title field is required'))
                })}
                onSubmit={async (
                  _values,
                  { resetForm, setErrors, setStatus, setSubmitting }
                ) => {
                  try {
                    await wait(1000);
                    resetForm();
                    setStatus({ success: true });
                    setSubmitting(false);
                    handleCreateProjectSuccess();
                  } catch (err) {
                    console.error(err);
                    setStatus({ success: false });
                    setErrors({ submit: err.message });
                    setSubmitting(false);
                  }
                }}
              >
                {({
                  errors,
                  handleBlur,
                  handleChange,
                  handleSubmit,
                  isSubmitting,
                  touched,
                  values
                }) => (
                  <form onSubmit={handleSubmit}>
                    <DialogContent
                      dividers
                      sx={{
                        p: 3
                      }}
                    >
                      <Grid container spacing={0}>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          md={3}
                          justifyContent="flex-end"
                          textAlign={{ sm: 'right' }}
                        >
                          <Box
                            pr={3}
                            sx={{
                              pt: `${theme.spacing(2)}`,
                              pb: { xs: 1, md: 0 }
                            }}
                            alignSelf="center"
                          >
                            <b>{t('Project title')}:</b>
                          </Box>
                        </Grid>
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <TextField
                            error={Boolean(touched.title && errors.title)}
                            fullWidth
                            helperText={touched.title && errors.title}
                            name="title"
                            placeholder={t('Project title here...')}
                            onBlur={handleBlur}
                            onChange={handleChange}
                            value={values.title}
                            variant="outlined"
                          />
                        </Grid>
                        <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                          <Box
                            pr={3}
                            sx={{
                              pb: { xs: 1, md: 0 }
                            }}
                          >
                            <b>{t('Description')}:</b>
                          </Box>
                        </Grid>
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <EditorWrapper>
                            <ReactQuill />
                          </EditorWrapper>
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          md={3}
                          justifyContent="flex-end"
                          textAlign={{ sm: 'right' }}
                        >
                          <Box
                            pr={3}
                            sx={{
                              pt: `${theme.spacing(2)}`,
                              pb: { xs: 1, md: 0 }
                            }}
                            alignSelf="center"
                          >
                            <b>{t('Tags')}:</b>
                          </Box>
                        </Grid>
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <Autocomplete
                            multiple
                            sx={{
                              m: 0
                            }}
                            limitTags={2}
                            // @ts-ignore
                            getOptionLabel={(option) => option.title}
                            options={projectTags}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                fullWidth
                                variant="outlined"
                                placeholder={t('Select project tags...')}
                              />
                            )}
                          />
                        </Grid>
                        <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                          <Box
                            pr={3}
                            sx={{
                              pb: { xs: 1, md: 0 }
                            }}
                          >
                            <b>{t('Upload files')}:</b>
                          </Box>
                        </Grid>
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <BoxUploadWrapper {...getRootProps()}>
                            <input {...getInputProps()} />
                            {isDragAccept && (
                              <>
                                <AvatarSuccess variant="rounded">
                                  <CheckTwoToneIcon />
                                </AvatarSuccess>
                                <Typography
                                  sx={{
                                    mt: 2
                                  }}
                                >
                                  {t('Drop the files to start uploading')}
                                </Typography>
                              </>
                            )}
                            {isDragReject && (
                              <>
                                <AvatarDanger variant="rounded">
                                  <CloseTwoToneIcon />
                                </AvatarDanger>
                                <Typography
                                  sx={{
                                    mt: 2
                                  }}
                                >
                                  {t('You cannot upload these file types')}
                                </Typography>
                              </>
                            )}
                            {!isDragActive && (
                              <>
                                <AvatarWrapper variant="rounded">
                                  <CloudUploadTwoToneIcon />
                                </AvatarWrapper>
                                <Typography
                                  sx={{
                                    mt: 2
                                  }}
                                >
                                  {t('Drag & drop files here')}
                                </Typography>
                              </>
                            )}
                          </BoxUploadWrapper>
                          {files.length > 0 && (
                            <>
                              <Alert
                                sx={{
                                  py: 0,
                                  mt: 2
                                }}
                                severity="success"
                              >
                                {t('You have uploaded')} <b>{files.length}</b>{' '}
                                {t('files')}!
                              </Alert>
                              <Divider
                                sx={{
                                  mt: 2
                                }}
                              />
                              <List disablePadding component="div">
                                {files}
                              </List>
                            </>
                          )}
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          md={3}
                          justifyContent="flex-end"
                          textAlign={{ sm: 'right' }}
                        >
                          <Box
                            pr={3}
                            sx={{
                              pt: `${theme.spacing(2)}`,
                              pb: { xs: 1, md: 0 }
                            }}
                            alignSelf="center"
                          >
                            <b>{t('Members')}:</b>
                          </Box>
                        </Grid>
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <Autocomplete
                            multiple
                            sx={{
                              m: 0
                            }}
                            limitTags={2}
                            // @ts-ignore
                            getOptionLabel={(option) => option.title}
                            options={members}
                            renderOption={(props, option) => (
                              <li {...props}>
                                <Avatar
                                  sx={{
                                    mr: 1
                                  }}
                                  src={option.avatar}
                                />
                                {option.name}
                              </li>
                            )}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="outlined"
                                fullWidth
                                InputLabelProps={{
                                  shrink: true
                                }}
                                placeholder={t('Select project members...')}
                              />
                            )}
                            renderTags={(members, getTagProps) =>
                              members.map((ev, index: number) => (
                                <Chip
                                  key={ev.name}
                                  label={ev.name}
                                  {...getTagProps({ index })}
                                  avatar={<Avatar src={ev.avatar} />}
                                />
                              ))
                            }
                          />
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          md={3}
                          justifyContent="flex-end"
                          textAlign={{ sm: 'right' }}
                        >
                          <Box
                            pr={3}
                            sx={{
                              pt: `${theme.spacing(2)}`,
                              pb: { xs: 1, md: 0 }
                            }}
                            alignSelf="center"
                          >
                            <b>{t('Due Date')}:</b>
                          </Box>
                        </Grid>
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <DatePicker
                            value={value}
                            onChange={(newValue) => {
                              setValue(newValue);
                            }}
                            renderInput={(params) => (
                              <TextField
                                placeholder={t('Select due date...')}
                                {...params}
                              />
                            )}
                          />
                        </Grid>

                        <Grid
                          item
                          xs={12}
                          sm={4}
                          md={3}
                          textAlign={{ sm: 'right' }}
                        />
                        <Grid
                          sx={{
                            mb: `${theme.spacing(3)}`
                          }}
                          item
                          xs={12}
                          sm={8}
                          md={9}
                        >
                          <Button
                            sx={{
                              mr: 2
                            }}
                            type="submit"
                            startIcon={
                              isSubmitting ? <CircularProgress size="1rem" /> : null
                            }
                            disabled={Boolean(errors.submit) || isSubmitting}
                            variant="contained"
                            size="large"
                          >
                            {t('Create project')}
                          </Button>
                          <Button
                            color="secondary"
                            size="large"
                            variant="outlined"
                            onClick={handleCreateProjectClose}
                          >
                            {t('Cancel')}
                          </Button>
                        </Grid>
                      </Grid>
                    </DialogContent>
                  </form>
                )}
              </Formik>
            </Dialog>

          </>
        )}

          

        {currentTab === 'desenvolvimento' && (

          <>
            <Card
              sx={{ p: 1, mb: 0}}
            >
                <Grid container spacing={2}>
                  
                 
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <Autocomplete
                        multiple
                        sx={{
                          m: 0
                        }}
                        limitTags={2}
                        // @ts-ignore
                        getOptionLabel={(option) => option.title}
                        options={projectVS}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            variant="outlined"
                            label={t('VS')}
                            placeholder={t('Select VS...')}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <Autocomplete
                        multiple
                        sx={{
                          m: 0
                        }}
                        limitTags={2}
                        // @ts-ignore
                        getOptionLabel={(option) => option.title}
                        options={projectEngenharia}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            variant="outlined"
                            label={t('Engenharia')}
                            placeholder={t('Select Engenharia...')}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <Autocomplete
                        multiple
                        sx={{
                          m: 0
                        }}
                        limitTags={2}
                        // @ts-ignore
                        getOptionLabel={(option) => option.title}
                        options={projectTecnologia}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            variant="outlined"
                            label={t('Tecnologia')}
                            placeholder={t('Select Tecnologia...')}
                          />
                        )}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box p={1}>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel>{t('Status')}</InputLabel>
                        <Select
                          value={filters.status || 'all'}
                          onChange={handleStatusChange}
                          label={t('Status')}
                        >
                          {statusOptions.map((statusOption) => (
                            <MenuItem key={statusOption.id} value={statusOption.id}>
                              {statusOption.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={3}
                    display="none"
                    justifyContent={{ xs: 'center', md: 'flex-end' }}
                  >
                    <Box p={1}>
                      <ToggleButtonGroup
                        value={toggleView}
                        exclusive
                        onChange={handleViewOrientation}
                      >
                        <ToggleButton disableRipple value="table_view">
                          <TableRowsTwoToneIcon />
                        </ToggleButton>
                        <ToggleButton disableRipple value="grid_view">
                          <GridViewTwoToneIcon />
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </Box>
                  </Grid>
                </Grid>
            </Card>

            {toggleView === 'table_view' && (
              <Card>
                {selectedBulkActions && (
                  <Box p={2}>
                    <BulkActions />
                  </Box>
                )}
                {!selectedBulkActions && (
                  <Box
                    p={2}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box>
                      <Typography component="span" variant="subtitle1">
                        {t('Showing')}:
                      </Typography>{' '}
                      <b>{paginatedProjects.length}</b> <b>{t('Consulta Job')}</b>
                    </Box>
                    <TablePagination
                      component="div"
                      count={filteredProjects.length}
                      onPageChange={handlePageChange}
                      onRowsPerPageChange={handleLimitChange}
                      page={page}
                      rowsPerPage={limit}
                      rowsPerPageOptions={[5, 10, 15]}
                    />
                  </Box>
                )}
                <Divider />

                {paginatedProjects.length === 0 ? (
                  <>
                    <Typography
                      sx={{
                        py: 10
                      }}
                      variant="h3"
                      fontWeight="normal"
                      color="text.secondary"
                      align="center"
                    >
                      {t(
                        "We couldn't find any projects matching your search criteria"
                      )}
                    </Typography>
                  </>
                ) : (
                  <>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell padding="checkbox">
                              <Checkbox
                                checked={selectedAllProjects}
                                indeterminate={selectedSomeProjects}
                                onChange={handleSelectAllProjects}
                              />
                            </TableCell>
                            <TableCell>{t('Name')}</TableCell>
                            <TableCell>{t('Tags')}</TableCell>
                            <TableCell>{t('Time Left')}</TableCell>
                            <TableCell>{t('Members')}</TableCell>
                            <TableCell>{t('Progress')}</TableCell>
                            <TableCell>{t('Status')}</TableCell>
                            <TableCell align="center">{t('Actions')}</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {paginatedProjects.map((project) => {
                            const isProjectSelected = selectedItems.includes(
                              project.id
                            );
                            return (
                              <TableRow
                                hover
                                key={project.id}
                                selected={isProjectSelected}
                              >
                                <TableCell padding="checkbox">
                                  <Checkbox
                                    checked={isProjectSelected}
                                    onChange={(event) =>
                                      handleSelectOneProject(event, project.id)
                                    }
                                    value={isProjectSelected}
                                  />
                                </TableCell>
                                <TableCell>
                                  <Typography noWrap variant="h5">
                                    {project.name}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  {project.tags.map((value) => {
                                    return (
                                      <span key={value}>
                                        <Link href="#">{value}</Link>,{' '}
                                      </span>
                                    );
                                  })}
                                </TableCell>
                                <TableCell>
                                  <Typography
                                    noWrap
                                    variant="subtitle1"
                                    color="text.primary"
                                  >
                                    {t('Due')}
                                    <b>
                                      {' '}
                                      {formatDistance(
                                        project.startDate,
                                        project.dueDate,
                                        {
                                          addSuffix: true
                                        }
                                      )}
                                    </b>
                                  </Typography>
                                  <Typography noWrap color="text.secondary">
                                    {t('Started')}:{' '}
                                    {format(project.dueDate, 'MMMM dd yyyy')}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Box display="flex" justifyContent="flex-start">
                                    {project.memberIds.length > 0 && (
                                      <AvatarGroup max={4}>
                                        {project.memberIds.map((member) => (
                                          <Tooltip
                                            arrow
                                            placement="top"
                                            key={member.id}
                                            title={member.name}
                                          >
                                            <Avatar
                                              sx={{
                                                width: 30,
                                                height: 30
                                              }}
                                              key={member.id}
                                              src={member.avatar}
                                            />
                                          </Tooltip>
                                        ))}
                                      </AvatarGroup>
                                    )}
                                  </Box>
                                </TableCell>
                                <TableCell align="center">
                                  <Box
                                    sx={{
                                      minWidth: 175
                                    }}
                                    display="flex"
                                    alignItems="center"
                                  >
                                    <LinearProgress
                                      sx={{
                                        flex: 1,
                                        mr: 1
                                      }}
                                      value={project.progress}
                                      color="primary"
                                      variant="determinate"
                                    />
                                    <Typography variant="subtitle1">
                                      {project.progress}%
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  <Typography noWrap>
                                    {getProjectStatusLabel(project.status)}
                                  </Typography>
                                </TableCell>
                                <TableCell align="center">
                                  <Typography noWrap>
                                    <Tooltip title={t('Edit')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <EditTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Stop')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <StopTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Composer')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <SourceTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Code Review')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <CodeTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title={t('Produtizar')} arrow>
                                      <IconButton onClick={handleCreateProjectOpen} color="primary">
                                        <LaunchTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    {/* <Tooltip title={t('Delete')} arrow>
                                      <IconButton
                                        onClick={handleConfirmDelete}
                                        color="primary"
                                      >
                                        <DeleteTwoToneIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip> */}
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    <Box p={2}>
                      <TablePagination
                        component="div"
                        count={filteredProjects.length}
                        onPageChange={handlePageChange}
                        onRowsPerPageChange={handleLimitChange}
                        page={page}
                        rowsPerPage={limit}
                        rowsPerPageOptions={[5, 10, 15]}
                      />
                    </Box>
                  </>
                )}
              </Card>
            )}
            {toggleView === 'grid_view' && (
              <>
                {paginatedProjects.length !== 0 && (
                  <Card
                    sx={{
                      p: 2,
                      mb: 3
                    }}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <>
                        <Box display="flex" alignItems="center">
                          <Tooltip
                            arrow
                            placement="top"
                            title={t('Select all projects')}
                          >
                            <Checkbox
                              checked={selectedAllProjects}
                              indeterminate={selectedSomeProjects}
                              onChange={handleSelectAllProjects}
                            />
                          </Tooltip>
                        </Box>
                        {selectedBulkActions && (
                          <Box flex={1} pl={2}>
                            <BulkActions />
                          </Box>
                        )}
                        {!selectedBulkActions && (
                          <TablePagination
                            component="div"
                            count={filteredProjects.length}
                            onPageChange={handlePageChange}
                            onRowsPerPageChange={handleLimitChange}
                            page={page}
                            rowsPerPage={limit}
                            rowsPerPageOptions={[5, 10, 15]}
                          />
                        )}
                      </>
                    </Box>
                  </Card>
                )}
                {paginatedProjects.length === 0 ? (
                  <Typography
                    sx={{
                      py: 10
                    }}
                    variant="h3"
                    fontWeight="normal"
                    color="text.secondary"
                    align="center"
                  >
                    {t("We couldn't find any projects matching your search criteria")}
                  </Typography>
                ) : (
                  <>
                    {/* <Grid container spacing={3}>
                      {paginatedProjects.map((project) => {
                        const isProjectSelected = selectedItems.includes(project.id);

                        return (
                          <Grid item xs={12} sm={6} md={4} key={project.name}>
                            <CardWrapper
                              className={clsx({
                                'Mui-selected': isProjectSelected
                              })}
                            >
                              <Box
                                sx={{
                                  position: 'relative',
                                  zIndex: '2'
                                }}
                              >
                                <Box
                                  pl={2}
                                  py={1}
                                  pr={1}
                                  display="flex"
                                  alignItems="center"
                                  justifyContent="space-between"
                                >
                                  <Box>
                                    <Typography component="span">
                                      <b>{t('Tags')}:</b>{' '}
                                    </Typography>
                                    {project.tags.map((value) => {
                                      return (
                                        <span key={value}>
                                          <Link href="#">{value}</Link>,{' '}
                                        </span>
                                      );
                                    })}
                                  </Box>
                                  <Checkbox
                                    checked={isProjectSelected}
                                    onChange={(event) =>
                                      handleSelectOneProject(event, project.id)
                                    }
                                    value={isProjectSelected}
                                  />
                                </Box>
                                <Divider />
                                <CardMedia
                                  sx={{
                                    minHeight: 180
                                  }}
                                  image={project.screenshot}
                                />
                                <Divider />
                                <Box p={2}>
                                  {getProjectStatusLabel(project.status)}

                                  <Typography
                                    sx={{
                                      mt: 2
                                    }}
                                    variant="h4"
                                    gutterBottom
                                  >
                                    {project.name}
                                  </Typography>

                                  <Typography noWrap variant="subtitle2">
                                    {project.description}
                                  </Typography>
                                </Box>
                                <Box
                                  px={2}
                                  display="flex"
                                  alignItems="flex-end"
                                  justifyContent="space-between"
                                >
                                  <Box>
                                    <Typography variant="subtitle2">
                                      {t('Started')}:{' '}
                                    </Typography>
                                    <Typography variant="h5">
                                      {format(project.dueDate, 'MMMM dd yyyy')}
                                    </Typography>
                                  </Box>
                                  <Box>
                                    <Typography variant="subtitle2">
                                      {t('Due in')}:{' '}
                                      <Text color="black">
                                        {formatDistance(
                                          project.startDate,
                                          project.dueDate,
                                          {
                                            addSuffix: true
                                          }
                                        )}{' '}
                                        days
                                      </Text>
                                    </Typography>
                                  </Box>
                                </Box>

                                <Box px={2} pb={2} display="flex" alignItems="center">
                                  <LinearProgress
                                    sx={{
                                      flex: 1,
                                      mr: 1
                                    }}
                                    value={project.progress}
                                    color="primary"
                                    variant="determinate"
                                  />
                                  <Typography variant="subtitle1">
                                    {project.progress}%
                                  </Typography>
                                </Box>
                                <Divider />
                                <Box
                                  p={2}
                                  display="flex"
                                  alignItems="center"
                                  justifyContent="space-between"
                                >
                                  <Box display="flex" justifyContent="flex-start">
                                    {project.memberIds.length > 0 && (
                                      <AvatarGroup max={4}>
                                        {project.memberIds.map((member) => (
                                          <Tooltip
                                            arrow
                                            placement="top"
                                            key={member.id}
                                            title={member.name}
                                          >
                                            <Avatar
                                              sx={{
                                                width: 30,
                                                height: 30
                                              }}
                                              key={member.id}
                                              src={member.avatar}
                                            />
                                          </Tooltip>
                                        ))}
                                      </AvatarGroup>
                                    )}
                                  </Box>
                                  <Box>
                                    <Button
                                      sx={{
                                        mr: 1
                                      }}
                                      size="small"
                                      variant="contained"
                                      color="primary"
                                    >
                                      {t('Edit')}
                                    </Button>
                                    <Tooltip title={t('Delete')} arrow>
                                      <IconButtonError
                                        onClick={handleConfirmDelete}
                                        color="primary"
                                      >
                                        <DeleteTwoToneIcon fontSize="small" />
                                      </IconButtonError>
                                    </Tooltip>
                                  </Box>
                                </Box>
                              </Box>
                            </CardWrapper>
                          </Grid>
                        );
                      })}
                    </Grid> */}
                    <Card
                      sx={{
                        p: 2,
                        mt: 3,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <Box>
                        <Typography component="span" variant="subtitle1">
                          {t('Showing')}
                        </Typography>{' '}
                        <b>{limit}</b> {t('of')} <b>{filteredProjects.length}</b>{' '}
                        <b>{t('projects')}</b>
                      </Box>
                      <TablePagination
                        component="div"
                        count={filteredProjects.length}
                        onPageChange={handlePageChange}
                        onRowsPerPageChange={handleLimitChange}
                        page={page}
                        rowsPerPage={limit}
                        labelRowsPerPage=""
                        rowsPerPageOptions={[5, 10, 15]}
                      />
                    </Card>
                  </>
                )}
              </>
            )}
            {!toggleView && (
              <Card
                sx={{
                  textAlign: 'center',
                  p: 3
                }}
              >
                <Typography
                  align="center"
                  variant="h4"
                  fontWeight="normal"
                  color="text.secondary"
                  sx={{
                    my: 5
                  }}
                  gutterBottom
                >
                  {t(
                    'Choose between table or grid views for displaying the projects list.'
                  )}
                </Typography>
              </Card>
            )}

            {/* <DialogWrapper
              open={openConfirmDelete}
              maxWidth="sm"
              fullWidth
              TransitionComponent={Transition}
              keepMounted
              onClose={closeConfirmDelete}
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexDirection="column"
                p={5}
              >
                <AvatarError>
                  <CloseIcon />
                </AvatarError>

                <Typography
                  align="center"
                  sx={{
                    pt: 4,
                    px: 6
                  }}
                  variant="h3"
                >
                  {t('Do you really want to delete this project')}?
                </Typography>

                <Typography
                  align="center"
                  sx={{
                    pt: 2,
                    pb: 4,
                    px: 6
                  }}
                  fontWeight="normal"
                  color="text.secondary"
                  variant="h4"
                >
                  {t("You won't be able to revert after deletion")}
                </Typography>

                <Box>
                  <Button
                    variant="text"
                    size="large"
                    sx={{
                      mx: 1
                    }}
                    onClick={closeConfirmDelete}
                  >
                    {t('Cancel')}
                  </Button>
                  <ButtonError
                    onClick={handleDeleteCompleted}
                    size="large"
                    sx={{
                      mx: 1,
                      px: 3
                    }}
                    variant="contained"
                  >
                    {t('Delete')}
                  </ButtonError>
                </Box>
              </Box>
            </DialogWrapper> */}

            <Dialog
        fullWidth
        maxWidth="md"
        open={open}
        onClose={handleCreateProjectClose}
      >
        <DialogTitle
          sx={{
            p: 3
          }}
        >
          <Typography variant="h4" gutterBottom>
            {t('Create new project')}
          </Typography>
          <Typography variant="subtitle2">
            {t('Use this dialog window to add a new project')}
          </Typography>
        </DialogTitle>
        <Formik
          initialValues={{
            title: '',
            submit: null
          }}
          validationSchema={Yup.object().shape({
            title: Yup.string()
              .max(255)
              .required(t('The title field is required'))
          })}
          onSubmit={async (
            _values,
            { resetForm, setErrors, setStatus, setSubmitting }
          ) => {
            try {
              await wait(1000);
              resetForm();
              setStatus({ success: true });
              setSubmitting(false);
              handleCreateProjectSuccess();
            } catch (err) {
              console.error(err);
              setStatus({ success: false });
              setErrors({ submit: err.message });
              setSubmitting(false);
            }
          }}
        >
          {({
            errors,
            handleBlur,
            handleChange,
            handleSubmit,
            isSubmitting,
            touched,
            values
          }) => (
            <form onSubmit={handleSubmit}>
              <DialogContent
                dividers
                sx={{
                  p: 3
                }}
              >
                <Grid container spacing={0}>
                  <Grid
                    item
                    xs={12}
                    sm={4}
                    md={3}
                    justifyContent="flex-end"
                    textAlign={{ sm: 'right' }}
                  >
                    <Box
                      pr={3}
                      sx={{
                        pt: `${theme.spacing(2)}`,
                        pb: { xs: 1, md: 0 }
                      }}
                      alignSelf="center"
                    >
                      <b>{t('Project title')}:</b>
                    </Box>
                  </Grid>
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <TextField
                      error={Boolean(touched.title && errors.title)}
                      fullWidth
                      helperText={touched.title && errors.title}
                      name="title"
                      placeholder={t('Project title here...')}
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values.title}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                    <Box
                      pr={3}
                      sx={{
                        pb: { xs: 1, md: 0 }
                      }}
                    >
                      <b>{t('Description')}:</b>
                    </Box>
                  </Grid>
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <EditorWrapper>
                      <ReactQuill />
                    </EditorWrapper>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={4}
                    md={3}
                    justifyContent="flex-end"
                    textAlign={{ sm: 'right' }}
                  >
                    <Box
                      pr={3}
                      sx={{
                        pt: `${theme.spacing(2)}`,
                        pb: { xs: 1, md: 0 }
                      }}
                      alignSelf="center"
                    >
                      <b>{t('Tags')}:</b>
                    </Box>
                  </Grid>
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <Autocomplete
                      multiple
                      sx={{
                        m: 0
                      }}
                      limitTags={2}
                      // @ts-ignore
                      getOptionLabel={(option) => option.title}
                      options={projectTags}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          variant="outlined"
                          placeholder={t('Select project tags...')}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                    <Box
                      pr={3}
                      sx={{
                        pb: { xs: 1, md: 0 }
                      }}
                    >
                      <b>{t('Upload files')}:</b>
                    </Box>
                  </Grid>
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <BoxUploadWrapper {...getRootProps()}>
                      <input {...getInputProps()} />
                      {isDragAccept && (
                        <>
                          <AvatarSuccess variant="rounded">
                            <CheckTwoToneIcon />
                          </AvatarSuccess>
                          <Typography
                            sx={{
                              mt: 2
                            }}
                          >
                            {t('Drop the files to start uploading')}
                          </Typography>
                        </>
                      )}
                      {isDragReject && (
                        <>
                          <AvatarDanger variant="rounded">
                            <CloseTwoToneIcon />
                          </AvatarDanger>
                          <Typography
                            sx={{
                              mt: 2
                            }}
                          >
                            {t('You cannot upload these file types')}
                          </Typography>
                        </>
                      )}
                      {!isDragActive && (
                        <>
                          <AvatarWrapper variant="rounded">
                            <CloudUploadTwoToneIcon />
                          </AvatarWrapper>
                          <Typography
                            sx={{
                              mt: 2
                            }}
                          >
                            {t('Drag & drop files here')}
                          </Typography>
                        </>
                      )}
                    </BoxUploadWrapper>
                    {files.length > 0 && (
                      <>
                        <Alert
                          sx={{
                            py: 0,
                            mt: 2
                          }}
                          severity="success"
                        >
                          {t('You have uploaded')} <b>{files.length}</b>{' '}
                          {t('files')}!
                        </Alert>
                        <Divider
                          sx={{
                            mt: 2
                          }}
                        />
                        <List disablePadding component="div">
                          {files}
                        </List>
                      </>
                    )}
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={4}
                    md={3}
                    justifyContent="flex-end"
                    textAlign={{ sm: 'right' }}
                  >
                    <Box
                      pr={3}
                      sx={{
                        pt: `${theme.spacing(2)}`,
                        pb: { xs: 1, md: 0 }
                      }}
                      alignSelf="center"
                    >
                      <b>{t('Members')}:</b>
                    </Box>
                  </Grid>
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <Autocomplete
                      multiple
                      sx={{
                        m: 0
                      }}
                      limitTags={2}
                      // @ts-ignore
                      getOptionLabel={(option) => option.title}
                      options={members}
                      renderOption={(props, option) => (
                        <li {...props}>
                          <Avatar
                            sx={{
                              mr: 1
                            }}
                            src={option.avatar}
                          />
                          {option.name}
                        </li>
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="outlined"
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder={t('Select project members...')}
                        />
                      )}
                      renderTags={(members, getTagProps) =>
                        members.map((ev, index: number) => (
                          <Chip
                            key={ev.name}
                            label={ev.name}
                            {...getTagProps({ index })}
                            avatar={<Avatar src={ev.avatar} />}
                          />
                        ))
                      }
                    />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={4}
                    md={3}
                    justifyContent="flex-end"
                    textAlign={{ sm: 'right' }}
                  >
                    <Box
                      pr={3}
                      sx={{
                        pt: `${theme.spacing(2)}`,
                        pb: { xs: 1, md: 0 }
                      }}
                      alignSelf="center"
                    >
                      <b>{t('Due Date')}:</b>
                    </Box>
                  </Grid>
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <DatePicker
                      value={value}
                      onChange={(newValue) => {
                        setValue(newValue);
                      }}
                      renderInput={(params) => (
                        <TextField
                          placeholder={t('Select due date...')}
                          {...params}
                        />
                      )}
                    />
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    sm={4}
                    md={3}
                    textAlign={{ sm: 'right' }}
                  />
                  <Grid
                    sx={{
                      mb: `${theme.spacing(3)}`
                    }}
                    item
                    xs={12}
                    sm={8}
                    md={9}
                  >
                    <Button
                      sx={{
                        mr: 2
                      }}
                      type="submit"
                      startIcon={
                        isSubmitting ? <CircularProgress size="1rem" /> : null
                      }
                      disabled={Boolean(errors.submit) || isSubmitting}
                      variant="contained"
                      size="large"
                    >
                      {t('Create project')}
                    </Button>
                    <Button
                      color="secondary"
                      size="large"
                      variant="outlined"
                      onClick={handleCreateProjectClose}
                    >
                      {t('Cancel')}
                    </Button>
                  </Grid>
                </Grid>
              </DialogContent>
            </form>
          )}
        </Formik>
      </Dialog>

          </>
          
        )}

      
      </Card>



     
    </>
  );
};

Results.propTypes = {
  projects: PropTypes.array.isRequired
};

Results.defaultProps = {
  projects: []
};

export default Results;
