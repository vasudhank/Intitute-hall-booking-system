import "../AppBar/AppBar.css"
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { removeStatus } from "../../../store/slices/userSlice";



export default function DepartmentAppBar() {

  const navigate=useNavigate()
  const dispatch = useDispatch()


  const logout = async ()=> {
    try{
      const res = await axios.get('http://localhost:8000/api/logout',{
        withCredentials:true
      });
      dispatch(removeStatus());
      navigate('/department_login')
    }
    catch{

    }
  }



    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);
  
    const handleOpenNavMenu = (event) => {
      setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
      setAnchorElUser(event.currentTarget);
    };
  
    const handleCloseNavMenu = () => {
      setAnchorElNav(null);
    };
  
    const handleCloseUserMenu = () => {
      setAnchorElUser(null);
    };
  



  return (
    <>

    <AppBar position="static" className="appbar">
        
    <Container maxWidth="xl">
      <Toolbar disableGutters sx={{ display: 'flex', alignItems: 'center' }}>
  {/* Left side title */}
  <Typography
    className="text-appbar"
    variant="h4"
    noWrap
    component="a"
    sx={{
      mr: 2,
      display: { xs: 'none', md: 'flex' },
      fontFamily: 'RecklessNeue',
      fontStyle: 'normal',
      color: 'white',
      letterSpacing: '.3rem',
      textDecoration: 'none',
    }}
  >
    DEPARTMENT
  </Typography>

  <Box sx={{ flexGrow: 1 }} />

  {/* Right side avatar */}
  <Box sx={{ flexGrow: 0 }}>
    <Tooltip title="Open settings">
      <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
        <Avatar alt="" src="" sx={{ color: 'black' }} />
      </IconButton>
    </Tooltip>

    <Menu
      sx={{ mt: '45px', color: 'white' }}
      id="menu-appbar"
      anchorEl={anchorElUser}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={Boolean(anchorElUser)}
      onClose={handleCloseUserMenu}
    >
      <MenuItem onClick={handleCloseUserMenu} sx={{ color: 'black' }}>
        <Link to="/">
          <Typography textAlign="center" className="dropdown-text" sx={{ color: 'black' }}>
            HOME
          </Typography>
        </Link>
      </MenuItem>

      <MenuItem onClick={handleCloseUserMenu} sx={{ color: 'black' }}>
        <Typography onClick={logout} textAlign="center" className="dropdown-text" sx={{ color: 'black' }}>
          LOGOUT
        </Typography>
      </MenuItem>
    </Menu>
  </Box>
</Toolbar>

    </Container>
  </AppBar>
  </>
  )
}
