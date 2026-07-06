import {
  Avatar,
  Box,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import type { ReactNode } from 'react';
import { APP_TITLE } from '../constants/authConstants';

interface LoginLayoutProps {
  children: ReactNode;
}

export function LoginLayout({ children }: LoginLayoutProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 3, sm: 4 },
        background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, #E3F2FD 55%, #E0F7FA 100%)`,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: '100%',
          maxWidth: 480,
          p: { xs: 3, sm: 4, md: 5 },
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Avatar
            sx={{
              width: isMobile ? 64 : 72,
              height: isMobile ? 64 : 72,
              bgcolor: 'primary.main',
              boxShadow: 3,
            }}
            aria-label="Company logo placeholder"
          >
            <SmartToyOutlinedIcon sx={{ fontSize: isMobile ? 32 : 36 }} />
          </Avatar>

          <Stack spacing={1}>
            <Typography
              variant={isMobile ? 'h6' : 'h5'}
              component="h1"
              color="text.primary"
            >
              {APP_TITLE}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome back. Sign in to access your AMS workbench.
            </Typography>
          </Stack>
        </Stack>

        <Box component="section" sx={{ mt: 4 }}>
          {children}
        </Box>
      </Paper>
    </Box>
  );
}
