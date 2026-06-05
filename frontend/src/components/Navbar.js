import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Public as GlobeIcon, Logout as LogoutIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
        borderBottom: '2px solid #D4A017',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 } }}>
        {/* Logo */}
        <Box display="flex" alignItems="center" gap={1}>
          <GlobeIcon sx={{ color: '#D4A017', fontSize: 28 }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.5px',
              '& span': { color: '#D4A017' },
            }}
          >
            Task<span>Planet</span>
          </Typography>
        </Box>

        {/* Right side */}
        {user && (
          <Box display="flex" alignItems="center" gap={1.5}>
            <Avatar
              sx={{
                width: 34,
                height: 34,
                bgcolor: '#D4A017',
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {user.username[0].toUpperCase()}
            </Avatar>
            <Typography
              variant="body2"
              sx={{ color: '#ccc', display: { xs: 'none', sm: 'block' } }}
            >
              @{user.username}
            </Typography>
            <Tooltip title="Logout">
              <IconButton
                onClick={logout}
                size="small"
                sx={{
                  color: '#aaa',
                  '&:hover': { color: '#E53935', bgcolor: 'rgba(229,57,53,0.1)' },
                }}
              >
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
