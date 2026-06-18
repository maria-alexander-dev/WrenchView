import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';
import BusinessIcon from '@mui/icons-material/Business';
import QueryBuilderIcon from '@mui/icons-material/QueryBuilder';

function ContactUs() {
  const brandCyan = '#00f2fe';
  const baseBg = '#121212';
  const surfaceBg = '#1E1E1E';
  const structuralBorder = '#2A2A2A';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    dealershipName: '',
    roVolume: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Enterprise Pilot Request Submission:', formData);
    // logic here eventually
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      backgroundColor: baseBg,
      color: '#FFFFFF',
      '& fieldset': { borderColor: structuralBorder },
      '&:hover fieldset': { borderColor: '#404040' },
      '&.Mui-focused fieldset': { borderColor: brandCyan },
    },
    '& .MuiInputLabel-root': { 
      color: '#A0A0A0',
      '&.Mui-focused': { color: brandCyan }
    },
    '& .MuiSelect-icon': { color: '#A0A0A0' },
    mb: 3
  };

  return (
    <Box 
      sx={{ 
        width: '100%', 
        py: { xs: 10, md: 14 }, 
        backgroundColor: baseBg,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={8} alignItems="stretch">
          
          {/* LEFT COLUMN: ARCHITECTURAL COPY & DIRECT LINKS */}
          <Grid size={{ xs: 12, md: 4 }} offset={{ md: 1 }} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Typography 
              variant="h3" 
              component="h2" 
              sx={{ 
                fontWeight: 900, 
                color: '#FFFFFF',
                fontSize: { xs: '2.2rem', md: '3.2rem' }, 
                lineHeight: 1.1, 
                letterSpacing: '-0.02em',
                mb: 3
              }}
            >
              Initiate Your <br />
              <span style={{ color: brandCyan }}>Pilot Program.</span>
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#A0A0A0', 
                lineHeight: 1.7, 
                fontSize: '1.05rem', 
                mb: 6 
              }}
            >
              Let’s map out your rollout. Connect with our team today for an immediate DMS compatibility audit and a custom demonstration of our AI-powered voice configurations.
            </Typography>

            {/* Micro Structural Contact Details */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <BusinessIcon sx={{ color: brandCyan, mt: '2px' }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, letterSpacing: '0.02em' }}>Enterprise Solutions HQ</Typography>
                  <Typography variant="body2" sx={{ color: '#A0A0A0', mt: 0.5 }}>100 Automotive Way, Suite 400<br />Cochranville, PA 19330</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <EmailIcon sx={{ color: brandCyan, mt: '2px' }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, letterSpacing: '0.02em' }}>Direct Technical Channels</Typography>
                  <Typography variant="body2" sx={{ color: '#A0A0A0', mt: 0.5 }}>integrations@wrenchview.io<br />pilots@wrenchview.io</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <QueryBuilderIcon sx={{ color: brandCyan, mt: '2px' }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, letterSpacing: '0.02em' }}>Response Architecture</Typography>
                  <Typography variant="body2" sx={{ color: '#A0A0A0', mt: 0.5 }}>Dedicated technical account managers respond to incoming enterprise architecture queries within 2 hours.</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* RIGHT COLUMN: INTERACTIVE INPUT FORM CARD */}
          <Grid size={{ xs: 12, md: 6 }} >
            <Paper 
              component="form"
              onSubmit={handleSubmit}
              elevation={0}
              sx={{ 
                backgroundColor: surfaceBg, 
                border: `1px solid ${structuralBorder}`,
                borderRadius: '16px',
                p: { xs: 4, md: 6 },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName"
                    variant="outlined"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    sx={inputStyles}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Corporate Email"
                    name="email"
                    type="email"
                    variant="outlined"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    sx={inputStyles}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Dealership / Group Name"
                    name="dealershipName"
                    variant="outlined"
                    required
                    value={formData.dealershipName}
                    onChange={handleChange}
                    sx={inputStyles}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    select
                    label="Monthly RO Volume"
                    name="roVolume"
                    variant="outlined"
                    required
                    value={formData.roVolume}
                    onChange={handleChange}
                    sx={inputStyles}
                  >
                    <MenuItem value="under-500">Under 500 ROs / mo</MenuItem>
                    <MenuItem value="500-1500">500 – 1,500 ROs / mo</MenuItem>
                    <MenuItem value="1500-3000">1,500 – 3,000 ROs / mo</MenuItem>
                    <MenuItem value="3000-plus">3,000+ ROs / mo</MenuItem>
                  </TextField>
                </Grid>
              </Grid>

              <TextField
                fullWidth
                label="System Requirements / Message Notes"
                name="message"
                variant="outlined"
                multiline
                rows={4}
                value={formData.message}
                onChange={handleChange}
                sx={inputStyles}
                helperText="Specify if your location runs on CDK, Reynolds & Reynolds, or Dealertrack DMS architectures."
                FormHelperTextProps={{ sx: { color: '#606060', mt: 0.5 } }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: brandCyan,
                  color: '#000000',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'none',
                  py: 2,
                  mt: 2,
                  borderRadius: '8px',
                  boxShadow: `0px 4px 14px rgba(0, 242, 254, 0.2)`,
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    backgroundColor: '#FFFFFF',
                    boxShadow: `0px 6px 20px rgba(255, 255, 255, 0.3)`,
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Submit Request
              </Button>
            </Paper>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}

export default ContactUs;